<p align="center"><img src="desktop/disc.png" alt="DiscArchive Music" width="92"></p>

# DiscArchive Music

一款面向 Windows 的本地音乐播放器。把音乐文件夹变成可拖动的 3D 唱片架，点开唱片就能查看封面、波形和逐行歌词。

## 下载 v1.5.0

| Windows x64 | 使用方式 |
| --- | --- |
| [免安装版](https://github.com/Silong32/DiscArchive-Music/releases/download/v1.5.0/DiscArchive-Music-1.5.0-Portable-x64.exe) | 双击运行，首次启动需要等待解压 |
| [安装版](https://github.com/Silong32/DiscArchive-Music/releases/download/v1.5.0/DiscArchive-Music-1.5.0-Setup-x64.exe) | 可选安装路径，创建桌面和开始菜单快捷方式 |

两个版本均内置播放器和标签编辑组件，无需安装 Node.js。更新说明和文件校验值见 [v1.5.0 发行页](https://github.com/Silong32/DiscArchive-Music/releases/tag/v1.5.0)。

## 主要功能

- **唱片架**　支持 Wave 和 Shelf 两种布局，可用滚轮或按住鼠标左键翻阅唱片。点击唱片盒开盖或合盖。
- **本地曲库**　可添加多个根目录，逐层展开子文件夹，按文件夹搜索和播放。手动扫描后保存索引，重新启动时直接读取。
- **播放控制**　支持顺序播放、列表循环、单曲循环和随机播放。Windows 任务栏缩略图和系统托盘右键菜单都能切歌、播放和暂停。
- **歌词**　支持同名 LRC 文件、内嵌歌词、手动导入和在线匹配。在线匹配默认开启，会向歌词服务发送歌名、歌手等查询信息，可在歌词菜单关闭。
- **标签编辑**　按目录选择文件，编辑曲目信息、裁剪封面和写入歌词。保存时先备份原始音频文件。

## 从源码运行

在 Windows x64 上准备 Node.js 22.12 或更高版本及 npm。在项目根目录执行以下命令。

```powershell
npm ci
npm start
```

第一次打开时，点击「目录」→「添加文件夹」，按需勾选「包含子文件夹」，再点击「保存并扫描」。以后添加或移除文件后，点击顶栏「扫描曲库」更新索引。

也可以双击 `Offline.cmd` 启动本机网页播放器。网页模式需要保持命令窗口运行，任务栏和托盘控制仅在桌面版提供。

## 测试与打包

| 命令 | 用途 |
| --- | --- |
| `npm test` | 运行曲库、播放模式、标签读写、封面裁剪等测试 |
| `npm run icon` | 生成桌面图标及深浅色任务栏控件 |
| `npm run dist` | 生成 Windows x64 安装版和免安装版，输出到 `dist/` |

仓库包含启动所需的前端资源和 Windows 标签组件 `tagger/DiscTags.exe`。组件源代码和重新构建方法见 [标签组件说明](tagger/README.md)。当前构建未配置代码签名。

## 文件与数据

曲库设置、扫描索引、播放偏好和标签备份保存在本机 `%LOCALAPPDATA%\DiscArchive-Music` 下。保存标签会修改歌曲文件，最近 10 份原文件备份保存在 `tag-backups` 子目录。仓库不包含个人音乐和曲库索引。

更多操作见 [桌面版说明](桌面版说明.md)。

## 致谢

3D 唱片界面基于 Yi Xiang 的 [DISC™ Archive](https://discarchive.art/) 改编。项目保留原有署名。第三方模型、字体、纹理和代码的许可需分别核对。仓库附有 [Mutagen 许可](tagger/COPYING-mutagen.txt) 和 [Python 许可](tagger/LICENSE-python.txt)。
