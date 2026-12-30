using System;
using System.IO;
using System.Diagnostics;
using System.Security.Cryptography;
using System.Threading;
using System.Windows.Forms;

// The installed directory and the portable launcher may both be locked until the app exits.
// This small, per-user Windows helper is started from outside either directory.
internal static class DiscUpdate {
    private static string Read(string key) {
        return Environment.GetEnvironmentVariable("DISC_UPDATE_" + key) ?? "";
    }
    private static void Validate(string file, string version) {
        var info = FileVersionInfo.GetVersionInfo(file);
        if (info.ProductName != "DiscArchive Music" || info.FileVersion != version)
            throw new InvalidDataException("version");
    }
    private static void WaitForPlayer() {
        int id = Int32.Parse(Read("PID"));
        Process player;
        try { player = Process.GetProcessById(id); }
        catch (ArgumentException) { return; }
        using (player) {
            if (!player.WaitForExit(30000)) throw new TimeoutException();
        }
    }
    private static void ReplacePortable(string source, string target) {
        if (!String.Equals(Path.GetDirectoryName(source),Path.GetDirectoryName(target),StringComparison.OrdinalIgnoreCase)
            || !String.Equals(Path.GetExtension(target), ".exe", StringComparison.OrdinalIgnoreCase)
            || (File.GetAttributes(target) & FileAttributes.ReparsePoint) != 0)
            throw new InvalidDataException("target");
        Validate(target, Read("FROM"));
        for (int i = 0; ; i++) {
            try { File.Replace(source, target, null); return; }
            catch (IOException) { if (i >= 99) throw; }
            catch (UnauthorizedAccessException) { if (i >= 99) throw; }
            Thread.Sleep(300);
        }
    }
    private static Process Start(string exe, string args) {
        var options = new ProcessStartInfo(exe, args) {
            WorkingDirectory = Path.GetDirectoryName(exe), UseShellExecute = true
        };
        return Process.Start(options);
    }
    [STAThread]
    static int Main() {
        string source = Read("SOURCE"), portable = Read("PORTABLE");
        Guid id;
        const string prefix = "DiscArchive-Update-";
        string name = Path.GetFileNameWithoutExtension(source);
        if (!Path.IsPathRooted(source) || !name.StartsWith(prefix, StringComparison.Ordinal)
            || !Guid.TryParseExact(name.Substring(prefix.Length), "D", out id)
            || Path.GetExtension(source) != (portable.Length > 0 ? ".part" : ".exe")) return 2;
        try {
            WaitForPlayer();
            bool restart = Read("RESTART") == "1";
            using (var hash = SHA256.Create())
            using (var stream = File.OpenRead(source)) {
                string actual = BitConverter.ToString(hash.ComputeHash(stream)).Replace("-", "");
                if (!String.Equals(actual, Read("HASH"), StringComparison.OrdinalIgnoreCase))
                    throw new InvalidDataException("digest");
                Validate(source, Read("VERSION"));
                if (portable.Length == 0) {
                    using (var setup = Start(source, restart ? "/S --updated --force-run" : "/S --updated")) {
                        setup.WaitForExit();
                        if (setup.ExitCode == 1223) {
                            MessageBox.Show("已取消管理员授权。可重新打开播放器，稍后再检查更新。", "DiscArchive Music",
                                MessageBoxButtons.OK, MessageBoxIcon.Information);
                            return 1223;
                        }
                        if (setup.ExitCode == 5) {
                            MessageBox.Show("无法写入原安装目录。请使用原 Windows 账户授权更新，或从 GitHub 发布页下载后手动安装。", "DiscArchive Music",
                                MessageBoxButtons.OK, MessageBoxIcon.Warning);
                            return 5;
                        }
                        if (setup.ExitCode != 0) throw new InvalidOperationException("setup");
                    }
                    return 0;
                }
            }
            ReplacePortable(source, portable);
            if (restart) Start(portable, "");
            return 0;
        } catch (Exception) {
            MessageBox.Show("更新未能完成，请检查文件权限和磁盘空间，或从 GitHub 发布页手动更新。","DiscArchive Music",MessageBoxButtons.OK,MessageBoxIcon.Warning);
            return 1;
        } finally {
            try { File.Delete(source); } catch (IOException) {} catch (UnauthorizedAccessException) {}
        }
    }
}
