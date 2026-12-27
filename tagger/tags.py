"""Offline tag adapter. The field names follow cd-player/taglib.py.
Writes use the indexed recording itself, with one short-lived handle per job.
"""
import base64
import json
import os
import stat
import sys

from mutagen.flac import FLAC, Picture
from mutagen.id3 import APIC, TXXX, Frames
from mutagen.mp3 import MP3
from mutagen.mp4 import MP4, MP4Cover, MP4FreeForm
from mutagen.oggopus import OggOpus
from mutagen.oggvorbis import OggVorbis
from mutagen.wave import WAVE

# ID3, Vorbis comment and iTunes key. Upper-case MP4 names use freeform atoms.
KEYS = {
    "title": ("TIT2", "TITLE", "©nam"), "artist": ("TPE1", "ARTIST", "©ART"),
    "album": ("TALB", "ALBUM", "©alb"), "albumartist": ("TPE2", "ALBUMARTIST", "aART"),
    "date": ("TDRC", "DATE", "©day"), "genre": ("TCON", "GENRE", "©gen"),
    "comment": ("COMM", "COMMENT", "©cmt"), "lyrics": ("USLT", "LYRICS", "©lyr"),
    "subtitle": ("TIT3", "SUBTITLE", "SUBTITLE"), "composer": ("TCOM", "COMPOSER", "©wrt"),
    "lyricist": ("TEXT", "LYRICIST", "LYRICIST"), "conductor": ("TPE3", "CONDUCTOR", "CONDUCTOR"),
    "remixer": ("TPE4", "REMIXER", "REMIXER"), "label": ("TPUB", "LABEL", "LABEL"),
    "catalognumber": ("TXXX:CATALOGNUMBER", "CATALOGNUMBER", "CATALOGNUMBER"),
    "isrc": ("TSRC", "ISRC", "ISRC"), "language": ("TLAN", "LANGUAGE", "LANGUAGE"),
    "bpm": ("TBPM", "BPM", "tmpo"), "grouping": ("TIT1", "GROUPING", "©grp"),
    "media": ("TMED", "MEDIA", "MEDIA"), "mood": ("TMOO", "MOOD", "MOOD"),
    "originaldate": ("TDOR", "ORIGINALDATE", "ORIGINALDATE"),
    "copyright": ("TCOP", "COPYRIGHT", "cprt"), "encoder": ("TENC", "ENCODER", "©too"),
    "sortname_artist": ("TSOP", "ARTISTSORT", "soar"), "sortname_album": ("TSOA", "ALBUMSORT", "soal")
}
PAIRS = {"track": ("TRCK", "trkn"), "disc": ("TPOS", "disk")}
ALIASES = {"albumartist": ["ALBUM ARTIST"], "date": ["YEAR"],
           "lyrics": ["UNSYNCEDLYRICS", "UNSYNCHRONIZEDLYRICS", "SYNCEDLYRICS", "SYNCHRONIZEDLYRICS"]}
FIELDS = set(KEYS) | {"track", "tracktotal", "disc", "disctotal"}


class Invalid(Exception):
    pass


def load(stream, ext):
    stream.seek(0)
    if ext in (".ogg", ".opus"):
        cls = OggOpus if b"OpusHead" in stream.read(128) else OggVorbis
        stream.seek(0)
    else:
        cls = {".mp3": MP3, ".flac": FLAC, ".wav": WAVE, ".m4a": MP4, ".mp4a": MP4}[ext]
    return cls(stream)


def text(value):
    if isinstance(value, (list, tuple)):
        return "; ".join(text(item) for item in value)
    if isinstance(value, bytes):
        return value.decode("utf-8", "replace")
    return str(value)


def id3_frame(tags, key):
    if key == "COMM":
        return next((x for x in tags.getall(key) if x.desc.lower() in ("", "comment")), None)
    if key == "USLT":
        return next(iter(tags.getall(key)), None) or next(
            (x for x in tags.getall("TXXX") if x.desc.upper() in ["LYRICS", *ALIASES["lyrics"]]), None)
    return tags.get(key)


def id3_fields(tags, changes):
    fields = {}
    for name, (key, _, _) in KEYS.items():
        frame = id3_frame(tags, key)
        if frame is not None:
            fields[name] = text(frame.genres if key == "TCON" else frame.text)
        if name not in changes:
            continue
        if frame is not None:
            del tags[frame.HashKey]
        value = changes[name]
        if not value:
            continue
        if key in ("USLT", "COMM"):
            desc = getattr(frame, "desc", "") if not isinstance(frame, TXXX) else ""
            tags.add(Frames[key](encoding=3, lang=getattr(frame, "lang", "eng"), desc=desc,
                                 text=value if key == "USLT" else [value]))
        elif key.startswith("TXXX:"):
            tags.add(TXXX(encoding=3, desc=key[5:], text=[value]))
        else:
            tags.add(Frames[key](encoding=3, text=[value]))
    return fields


def mapped_fields(tags, changes, mp4):
    fields = {}
    for name, (_, vorbis, atom) in KEYS.items():
        if mp4:
            key = "----:com.apple.iTunes:" + atom if atom.isascii() and atom.isupper() else atom
        else:
            key = next((k for k in [vorbis, *ALIASES.get(name, [])] if k in tags), vorbis)
        if key in tags:
            fields[name] = text(tags[key])
        if name not in changes:
            continue
        if key in tags:
            del tags[key]
        value = changes[name]
        if value:
            if mp4 and key.startswith("----:"):
                value = MP4FreeForm(value.encode("utf-8"))
            elif mp4 and key == "tmpo":
                value = int(value)
            tags[key] = [value]
    return fields


def fields_for(song, changes):
    tags = song.tags
    if tags is None:
        return {}
    id3, mp4 = isinstance(song, (MP3, WAVE)), isinstance(song, MP4)
    fields = id3_fields(tags, changes) if id3 else mapped_fields(tags, changes, mp4)
    for name, (fid, atom) in PAIRS.items():
        key = fid if id3 else atom if mp4 else name + "number"
        total = name + "total"
        aliases = (total, "total" + name + "s")
        if mp4:
            pair = tags.get(key, [(0, 0)])[0]
            cur, count = (str(n) if n else "" for n in pair[:2])
        else:
            frame = tags.get(key)
            raw = text(frame.text[0] if id3 else frame[0]) if frame else ""
            cur, _, count = raw.partition("/")
            if not id3:
                count = next((text(tags[k][0]) for k in aliases if tags.get(k)), count)
        fields[name], fields[total] = cur, count
        if name not in changes and total not in changes:
            continue
        cur, count = changes.get(name, cur), changes.get(total, count)
        if key in tags:
            del tags[key]
        if id3:
            if cur or count:
                tags.add(Frames[key](encoding=3, text=[cur + ("/" + count if count else "")]))
        elif mp4:
            if cur or count:
                tags[key] = [(int(cur or 0), int(count or 0))]
        else:
            for alias in aliases:
                if alias in tags:
                    del tags[alias]
            if cur:
                tags[key] = [cur]
            if count:
                tags[total] = [count]
    return fields


def artwork(song, change):
    # Replace only the front picture. Preserve booklets, back covers and other metadata.
    tags = song.tags
    if isinstance(song, FLAC):
        pictures = song.pictures
    elif isinstance(song, MP4):
        pictures = list(tags.get("covr", [])) if tags is not None else []
    elif isinstance(song, (MP3, WAVE)):
        pictures = tags.getall("APIC") if tags is not None else []
    else:
        pictures = [Picture(base64.b64decode(item)) for item in tags.get("metadata_block_picture", [])]
        for item in tags.get("coverart", []):
            pic = Picture()
            pic.type, pic.data = 3, base64.b64decode(item)
            pic.mime = "image/png" if pic.data.startswith(b"\x89PNG") else "image/jpeg"
            pictures.append(pic)
    if change is None:
        return len(pictures)
    if change["action"] == "clear":
        pictures = []
    else:
        data, mime = base64.b64decode(change["data"], validate=True), change["mime"]
        if isinstance(song, MP4):
            fmt = MP4Cover.FORMAT_PNG if mime == "image/png" else MP4Cover.FORMAT_JPEG
            pictures[:1] = [MP4Cover(data, imageformat=fmt)]
        else:
            front = next((item for item in pictures if item.type == 3), None)
            if front is not None:
                pictures.remove(front)
            if isinstance(song, (MP3, WAVE)):
                desc = getattr(front, "desc", "")
                while any(item.desc == desc for item in pictures):
                    desc += "Front"
                new = APIC(encoding=3, mime=mime, type=3, desc=desc, data=data)
            else:
                new = Picture()
                new.type, new.mime, new.data = 3, mime, data
                new.width, new.height = change["width"], change["height"]
            pictures.insert(0, new)
    if isinstance(song, FLAC):
        song.clear_pictures()
        for pic in pictures:
            song.add_picture(pic)
    elif isinstance(song, MP4):
        if "covr" in tags:
            del tags["covr"]
        if pictures:
            tags["covr"] = pictures
    elif isinstance(song, (MP3, WAVE)):
        tags.delall("APIC")
        for pic in pictures:
            tags.add(pic)
    else:
        for key in ("metadata_block_picture", "coverart", "coverartmime"):
            if key in tags:
                del tags[key]
        if pictures:
            tags["metadata_block_picture"] = [base64.b64encode(pic.write()).decode("ascii") for pic in pictures]
    return len(pictures)


def verify_source(stream, expected):
    info = os.fstat(stream.fileno())
    # libuv reports the 32-bit volume serial and 64-bit file ID on Windows.
    if (not stat.S_ISREG(info.st_mode) or info.st_nlink != 1
            or (info.st_dev & 0xffffffff) != int(expected["dev"])
            or (info.st_ino & 0xffffffffffffffff) != int(expected["ino"])
            or info.st_size != int(expected["size"])
            or info.st_mtime_ns != int(expected["mtimeNs"])):
        raise Invalid("文件已变化，请关闭编辑器并重新扫描。")


def write_tags(stream, job):
    verify_source(stream, job["expected"])
    song = load(stream, job["ext"])
    patch = job["fields"]
    if not set(patch).issubset(FIELDS):
        raise Invalid("有无法识别的标签字段。")
    if song.tags is None:
        song.add_tags()
    seconds = song.info.length
    fields_for(song, patch)
    pictures = artwork(song, job.get("cover"))
    # Check normalized values in memory before writing to the original.
    verify_fields(song, patch)
    options = {}
    if isinstance(song, (MP3, WAVE)):
        # Keep existing ID3v2.3 unless updated values need v2.4-only frames.
        v3 = song.tags.version[1] == 3 and not ({"mood", "originaldate", "date"} & patch.keys())
        options["v2_version"] = 3 if v3 else 4
    verify_source(stream, job["expected"])
    try:
        stream.seek(0)
        song.save(stream, **options)
        stream.flush()
        os.fsync(stream.fileno())
        check = load(stream, job["ext"])
        if abs(check.info.length - seconds) > .1 or artwork(check, None) != pictures:
            raise Invalid("音频或封面校验失败。")
        verify_fields(check, patch)
    except Exception as err:
        raise Invalid("写入或回读校验失败，请重新扫描并检查原文件。") from err
    return {"verified": True}


def verify_fields(song, patch):
    saved = fields_for(song, {})
    for key, value in patch.items():
        found = saved.get(key, "")
        if key in ("disc", "track", "tracktotal", "disctotal", "bpm") and value.isdecimal() and found.isdecimal():
            if int(value) == int(found):
                continue
        if found != value:
            if key in ("date", "originaldate"):
                raise Invalid("请使用 YYYY、YYYY-MM 或 YYYY-MM-DD 格式的日期。")
            raise Invalid("标签 “" + key + "” 无法原样保存。")


def run(job):
    writing = "fields" in job
    with open(job["file"], "r+b" if writing else "rb") as stream:
        if writing:
            return write_tags(stream, job)
        song = load(stream, job["ext"])
        return {"fields": fields_for(song, {}), "pictures": artwork(song, None)}


if __name__ == "__main__":
    try:
        result = run(json.loads(sys.stdin.buffer.read()))
    except Invalid as err:
        result = {"error": str(err)}
    except Exception as err:
        print(type(err).__name__, file=sys.stderr)
        result = {"error": "无法处理这个音频文件，请检查文件格式和读写权限。"}
    sys.stdout.buffer.write(json.dumps(result, ensure_ascii=False).encode("utf-8"))
