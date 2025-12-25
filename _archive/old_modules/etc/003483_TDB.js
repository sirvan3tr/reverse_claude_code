function TDB() {
    let A = process.platform,
        Q = {
            darwin: "/tmp/claude_cli_latest_screenshot.png",
            linux: "/tmp/claude_cli_latest_screenshot.png",
            win32: process.env.TEMP ? `${process.env.TEMP}\\claude_cli_latest_screenshot.png` : "C:\\Temp\\claude_cli_latest_screenshot.png"
        },
        B = Q[A] || Q.linux,
        G = {
            darwin: {
                checkImage: "osascript -e 'the clipboard as «class PNGf»'",
                saveImage: `osascript -e 'set png_data to (the clipboard as «class PNGf»)' -e 'set fp to open for access POSIX file "${B}" with write permission' -e 'write png_data to fp' -e 'close access fp'`,
                getPath: "osascript -e 'get POSIX path of (the clipboard as «class furl»)'",
                deleteFile: `rm -f "${B}"`
            },
            linux: {
                checkImage: 'xclip -selection clipboard -t TARGETS -o 2>/dev/null | grep -E "image/(png|jpeg|jpg|gif|webp)" || wl-paste -l 2>/dev/null | grep -E "image/(png|jpeg|jpg|gif|webp)"',
                saveImage: `xclip -selection clipboard -t image/png -o > "${B}" 2>/dev/null || wl-paste --type image/png > "${B}"`,
                getPath: "xclip -selection clipboard -t text/plain -o 2>/dev/null || wl-paste 2>/dev/null",
                deleteFile: `rm -f "${B}"`
            },
            win32: {
                checkImage: 'powershell -NoProfile -Command "(Get-Clipboard -Format Image) -ne $null"',
                saveImage: `powershell -NoProfile -Command "$img = Get-Clipboard -Format Image; if ($img) { $img.Save('${B.replace(/\\/g,"\\\\")}', [System.Drawing.Imaging.ImageFormat]::Png) }"`,
                getPath: 'powershell -NoProfile -Command "Get-Clipboard"',
                deleteFile: `del /f "${B}"`
            }
        };
    return {
        commands: G[A] || G.linux,
        screenshotPath: B
    }
}
