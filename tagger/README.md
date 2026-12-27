# 音乐标签

用项目根目录里的 `Offline.cmd` 启动播放器。点击顶栏「目录」右侧的「标签」，或在曲库内点击歌曲右侧的铅笔。也可以右键单击曲库中的歌曲、播放页的唱片或歌曲信息。

点击编辑器右上角的「选择歌曲」，按歌名、歌手或专辑搜索要编辑的曲目。选曲不影响当前播放。如果修改尚未保存，可以先保存再切换、放弃修改并切换，或返回继续编辑。

- 可编辑 FLAC、MP3、M4A、MP4A、WAV、OGG Vorbis 和 Opus。AAC 裸流只显示曲库信息。
- 编辑器展示文件内实际存在的标签。没有标题或歌手标签时，曲库可能根据文件名补齐展示信息。
- 「内嵌歌词」支持输入文字和导入 LRC / TXT。保存后歌词写入音乐文件，不修改外置歌词。同名 LRC 在播放时优先。
- 支持更换正面封面。替换时保留其他图片。点击「移除全部封面」并保存会删除文件中的所有图片。曲库仍可能使用目录里的封面图。
- 点击「保存修改」或按 Ctrl+S 才写入，保存后保留当前标签页。播放器核对文件并在内存中检查标签，直接写入原文件，回读校验后关闭文件。每次只处理一首，不生成临时音频副本。新增标签和封面可能使原文件变大。请勿在写入期间断开硬盘或强制结束程序。
- 使用「批量修改」可勾选歌曲、整个文件夹或搜索结果。只写入勾选且已填写的公共字段和选定的新封面。按 Ctrl+S 或「批量保存」核对清单，确认后才写入。失败项会保留选中状态，便于单独重试。
- 从 v1.6.1 起，单曲和批量保存均不再保留原文件备份，保存后无法在播放器中撤销。旧版生成的 `%LOCALAPPDATA%\DiscArchive-Music\tag-backups` 目录不会自动删除。

## 维护

项目附带 Windows x64 组件 `DiscTags.exe`，运行时直接使用同目录下的 `_internal` 依赖，免去每次编辑时的解压。正常使用无需安装 Python，也无需启动 cd-player。字段与封面逻辑参考 cd-player/taglib.py，适配器源代码为同目录下的 `tags.py`。播放器仅通过本地进程的标准输入和输出传递标签数据。

在项目根目录使用 Python 3.13、Mutagen 1.48.1 和 PyInstaller 6.22.3 可重新构建。Mutagen 和 Python 的许可文本见此目录。

```powershell
python -m pip install mutagen==1.48.1 pyinstaller==6.22.3
python -m PyInstaller --onedir --clean --noconfirm --noupx --name DiscTags --distpath .\dist\tagger --workpath "$env:TEMP\DiscTags-build" --specpath "$env:TEMP" .\tagger\tags.py
Copy-Item -LiteralPath .\dist\tagger\DiscTags\_internal -Destination .\tagger -Recurse -Force
Copy-Item -LiteralPath .\dist\tagger\DiscTags\DiscTags.exe -Destination .\tagger\DiscTags.exe -Force
node --test .\test\tags.test.cjs
```
