<p align="center"><img src="desktop/disc.png" alt="DiscArchive Music" width="92"></p>

# DiscArchive Music

一款面向 Windows 的本地音乐播放器。把音乐文件夹变成可拖动的 3D 唱片架，点开唱片就能查看封面、波形和逐行歌词。

[下载 Windows 版](https://github.com/Makise78/DiscArchive-Music/releases/latest) · [更多截图](#界面预览) · [版本记录](#版本更新记录)

[![Wave 视图中沿波浪排列的 3D 唱片盒和底部播放控件](docs/screenshots/wave.png)](docs/screenshots/wave.png)

## 下载 v1.8.0

| Windows x64 | 使用方式 |
| --- | --- |
| [免安装版 · Portable](https://github.com/Makise78/DiscArchive-Music/releases/download/v1.8.0/DiscArchive-Music-1.8.0-Portable-x64.exe) | 双击运行，首次启动需要等待解压 |
| [安装版 · Setup](https://github.com/Makise78/DiscArchive-Music/releases/download/v1.8.0/DiscArchive-Music-1.8.0-Setup-x64.exe) | 可选安装路径，创建桌面和开始菜单快捷方式 |

两个版本均内置播放器和标签编辑组件，无需安装 Node.js。文件校验值见 [v1.8.0 发行页](https://github.com/Makise78/DiscArchive-Music/releases/tag/v1.8.0)。

**从旧版升级**　v1.7.0 可在「设置 → 版本与更新」获取新版。已使用早期 v1.8 系列的用户请退出播放器（包括系统托盘），手动下载本页的安装版或替换免安装版。自动更新仅接受更高版本，无法自动覆盖同版或降级。v1.6.1 及更早版本也需手动下载。更新沿用原有曲库配置。

**安装与卸载修复**　已安装旧版 v1.8.0 的用户，请退出播放器（包括系统托盘），重新下载上方安装版，在原目录安装一次以更新卸载程序。安装包会请求管理员授权，日常播放无需管理员权限。此次修复仅涉及安装版，免安装版无需更换。

卸载会清理程序文件、安装包缓存和播放器缓存，保留音乐、曲库索引和偏好。若有文件被占用，请先关闭占用文件的程序，再从 Windows「已安装的应用」重试。

**升级提示**　从 v1.6.1 起，保存标签会直接修改歌曲文件，不再自动备份。保存后无法在播放器中撤销。升级不会清理旧备份。

## 窗口与更新

- **曲库目录**　点击搜索旁的「目录」，或在空曲库中点击「选择曲库目录」。添加文件夹，按需勾选「包含子文件夹」，再点击「保存并扫描」。以后添加或移除歌曲，点击顶栏的「扫描曲库」手动刷新。
- **系统托盘**　点击右上角「－」左侧的按钮收起到托盘。单击托盘图标恢复，右键可控制播放或退出。点 × 直接退出。
- **版本与更新**　点击 DISC™ 旁的版本号，查看当前版本和历史记录，或手动检查更新。默认启动时和每 12 小时检查一次，可在此关闭自动检查。发现新版后版本号上会出现红点，确认后才开始下载。校验通过后，可选择立即重启更新或退出时更新。

[![左上角版本号打开的版本与更新窗口](docs/screenshots/versions.png)](docs/screenshots/versions.png)

## 界面预览

以下唱片架、播放、曲库和标签截图取自 v1.6.1 的演示曲库。点击图片可放大查看。

| Shelf 唱片架 | 播放与逐行歌词 |
| :---: | :---: |
| [![Shelf 视图中竖放的唱片盒，盒脊印有歌名和歌手](docs/screenshots/shelf.png)](docs/screenshots/shelf.png) | [![打开唱片盒播放《日落航线》，右侧高亮当前歌词，底部显示点阵波形](docs/screenshots/player.png)](docs/screenshots/player.png) |
| **文件夹与曲目搜索** | **音乐标签与封面编辑** |
| [![展开本地曲库的子文件夹，在选中的文件夹中搜索或播放歌曲](docs/screenshots/library.png)](docs/screenshots/library.png) | [![标签编辑器中的专辑封面、曲目信息及批量修改入口](docs/screenshots/tags.png)](docs/screenshots/tags.png) |

## 主要功能

- **唱片架**　支持 Wave 和 Shelf 两种布局，可用滚轮或按住鼠标左键翻阅唱片。点击唱片盒开盖或合盖。
- **本地曲库**　可添加多个根目录，逐层展开子文件夹，按文件夹搜索和播放。手动扫描后保存索引，重新启动时直接读取。
- **播放控制**　支持顺序播放、列表循环、单曲循环和随机播放。Windows 任务栏缩略图和系统托盘右键菜单都能切歌、播放和暂停。
- **歌词**　支持同名 LRC 文件、内嵌歌词、手动导入和在线匹配。在线匹配默认开启，会向歌词服务发送歌名、歌手等查询信息，可在歌词菜单关闭。
- **标签编辑**　按目录选歌，编辑曲目信息、裁剪封面和写入歌词。在「标签 → 批量修改」里，可以给整张专辑统一填写艺术家、专辑名和封面。详见[音乐标签说明](tagger/README.md)。

## 版本更新记录

| 版本 | 主要更新 |
| --- | --- |
| v1.0.0 | 首个 Windows 桌面版，提供免安装版和安装版。采用无边框圆角窗口，支持 Wave 和 Shelf 两种 3D 唱片视图、自选曲库目录、歌曲搜索、点阵波形进度条、逐行歌词和单曲标签编辑。 |
| v1.1.0 | 支持按住鼠标左键拖动唱片架。曲库可以同时添加多个音乐目录，统一管理不同位置的歌曲。 |
| v1.2.0 | 曲库按歌曲所在的文件夹分组，可以切换子文件夹单独浏览和播放，并记住上次选择。移除独立的「开盖」按钮，直接单击唱片盒即可开合。 |
| v1.3.0 | 大曲库只加载视野附近的唱片并复用 3D 模型，减少翻阅卡顿。曲库默认显示顶层目录，点击后逐层展开。改为手动扫描，启动时读取上次保存的索引。 |
| v1.4.0 | 封面支持拖动选区，按正方形、原图比例或自由尺寸裁剪。新增系统托盘和四种播放模式，支持顺序播放、列表循环、单曲循环和随机播放。 |
| [v1.5.0](https://github.com/Makise78/DiscArchive-Music/releases/tag/v1.5.0) | 标签编辑器按总文件夹、子文件夹和文件名选歌，搜索结果保留目录层级。更换收起到托盘的图标，支持从任务栏缩略图和托盘菜单切歌、播放或暂停。修复旧曲库索引重启后可能无法打开标签的问题。 |
| [v1.6.0](https://github.com/Makise78/DiscArchive-Music/releases/tag/v1.6.0) | 单曲保存后停留在当前标签页。支持跨目录多选、整文件夹选择和全选搜索结果，可批量修改艺术家、专辑、专辑艺术家、年份或日期、流派、作曲及封面。写入前可核对清单，写入时显示进度，失败项可单独重试。 |
| [v1.6.1](https://github.com/Makise78/DiscArchive-Music/releases/tag/v1.6.1) | 单曲和批量编辑均直接写入原文件，取消自动备份和整首歌的临时副本。写入前核对文件，写入后回读标签并关闭文件。标签组件直接加载随附依赖，减少每次编辑时的磁盘写入。 |
| [v1.7.0](https://github.com/Makise78/DiscArchive-Music/releases/tag/v1.7.0) | 新增设置窗口，集中管理关闭行为、曲库目录和版本更新。支持收起到系统托盘、自动或手动检查新版本、后台下载、签名与文件校验、立即或退出时更新。 |
| [v1.8.0](https://github.com/Makise78/DiscArchive-Music/releases/tag/v1.8.0) | 精简顶栏，取消设置窗口和动态背景，恢复目录与托盘按钮。点击版本号可查看历史记录和检查更新，新版用红点提示。安装包启动时请求管理员授权。修复卸载残留程序文件和缓存的问题。 |

**批量编辑提示**　可以从当前歌曲带入艺术家、专辑和封面。只写入勾选的字段和选定的新封面，每首歌的标题、音轨号和歌词都会保留。保存前请核对歌曲和字段清单。

## 从源码运行

在 Windows x64 上准备 Node.js 22.12 或更高版本及 npm。在项目根目录执行以下命令。

```powershell
npm ci
npm start
```

也可以双击 `Offline.cmd` 启动本机网页播放器。网页模式需要保持命令窗口运行，任务栏和托盘控制仅在桌面版提供。

## 测试与打包

| 命令 | 用途 |
| --- | --- |
| `npm test` | 运行曲库、播放模式、标签读写、封面裁剪等测试 |
| `npm run icon` | 生成桌面图标及深浅色任务栏控件 |
| `npm run dist` | 生成 Windows x64 安装版和免安装版，输出到 `dist/` |
| `npm run update:manifest` | 仅供发布者使用，读取本地签名密钥并为两个已构建的 EXE 生成 `dist/disc-update.json` |

打包时会使用 Windows 的 .NET Framework 4.x 编译器，将 `desktop/DiscUpdate.cs` 构建为随播放器分发的更新程序。每次发布前同步更新 `site/assets/versions.js` 中的版本记录和 `tools/release-notes.txt`，构建并签署清单。将两个 EXE 和 `disc-update.json` 一起上传到对应版本的 GitHub Release，再设为最新版。客户端用内置公钥验证清单签名，下载后比对 SHA-256。签名私钥不随源码或程序分发。

仓库包含启动所需的前端资源和 Windows 标签组件 `tagger/DiscTags.exe` 及其依赖目录 `tagger/_internal`。组件源代码和重新构建方法见 [标签组件说明](tagger/README.md)。当前 EXE 未配置 Windows 代码签名。

## 文件与数据

曲库设置、扫描索引和播放偏好保存在本机 `%LOCALAPPDATA%\DiscArchive-Music` 下。从 v1.6.1 起，保存标签直接更新歌曲文件，不再生成备份。升级时不会删除旧版的 `tag-backups` 目录。仓库不包含个人音乐和曲库索引。

更多操作见 [桌面版说明](桌面版说明.md)。

## 致谢

3D 唱片界面基于 Yi Xiang 的 [DISC™ Archive](https://discarchive.art/) 改编。项目保留原有署名。第三方模型、字体、纹理和代码的许可需分别核对。仓库附有 [Mutagen 许可](tagger/COPYING-mutagen.txt) 和 [Python 许可](tagger/LICENSE-python.txt)。
