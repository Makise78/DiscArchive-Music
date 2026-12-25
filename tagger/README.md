# 音乐标签

用项目根目录里的 `Offline.cmd` 启动播放器。点击顶栏「目录」右侧的「标签」，或在曲库内点击歌曲右侧的铅笔。也可以右键单击曲库中的歌曲、播放页的唱片或歌曲信息。

点击编辑器右上角的「选择歌曲」，按歌名、歌手或专辑搜索要编辑的曲目。选曲不影响当前播放。如果修改尚未保存，可以先保存再切换、放弃修改并切换，或返回继续编辑。

- 可编辑 FLAC、MP3、M4A、MP4A、WAV、OGG Vorbis 和 Opus。AAC 裸流只显示曲库信息。
- 编辑器展示文件内实际存在的标签。没有标题或歌手标签时，曲库可能根据文件名补齐展示信息。
- 「内嵌歌词」支持输入文字和导入 LRC / TXT。保存后歌词写入音乐文件，不修改外置歌词。同名 LRC 在播放时优先。
- 支持更换正面封面。替换时保留其他图片。点击「移除全部封面」并保存会删除文件中的所有图片。曲库仍可能使用目录里的封面图。
- 点击「保存修改」或按 Ctrl+S 才写入，保存后保留当前标签页。只提交改动的字段。播放器先编辑同一目录的临时副本，回读校验，再备份并替换文件。请为歌曲所在磁盘和备份磁盘留出空间。
- 使用「批量修改」可勾选歌曲、整个文件夹或搜索结果。只写入勾选且已填写的公共字段和选定的新封面。按 Ctrl+S 或「批量保存」核对清单，确认后才写入。失败项会保留选中状态，便于单独重试。
- 备份目录为 `%LOCALAPPDATA%\DiscArchive-Music\tag-backups`，单曲保留最近 10 份。点击编辑器底部的备份提示或批量保存结果可查看路径。恢复时先复制所需的备份，去掉副本文件名末尾的 `.bak`，核对后放回曲库并重新扫描。
- 每批原文件在独立的 `batch-*` 目录内按序号保存，`manifest.json` 记录序号与原路径的对应关系。只有完成备份的歌曲才有对应的备份文件。批量备份不会自动删除，确认不再需要后可手动清理对应目录。

## 维护

项目附带 Windows x64 组件 `DiscTags.exe`。正常使用无需安装 Python，也无需启动 cd-player。字段与封面逻辑参考 cd-player/taglib.py，适配器源代码为同目录下的 `tags.py`。播放器仅通过本地进程的标准输入和输出传递标签数据。

在项目根目录使用 Python 3.13、Mutagen 1.48.1 和 PyInstaller 6.22.3 可重新构建。Mutagen 和 Python 的许可文本见此目录。

```powershell
python -m pip install mutagen==1.48.1 pyinstaller==6.22.3
python -m PyInstaller --onefile --clean --noconfirm --noupx --name DiscTags --distpath .\tagger --workpath "$env:TEMP\DiscTags-build" --specpath "$env:TEMP" .\tagger\tags.py
node --test .\test\tags.test.cjs
```
