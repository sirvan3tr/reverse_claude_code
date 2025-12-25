async function CY7(A) {
    let Q = kQ();
    if (Q === "macos") {
        let G = `set the clipboard to (read (POSIX file "${A.replace(/\\/g,"\\\\").replace(/"/g,"\\\"")}") as «class PNGf»)`,
            Z = await g6("osascript", ["-e", G], {
                timeout: 5000
            });
        if (Z.code === 0) return {
            success: !0,
            message: "Screenshot copied to clipboard"
        };
        return {
            success: !1,
            message: `Failed to copy to clipboard: ${Z.stderr}`
        }
    }
    if (Q === "linux") {
        if ((await g6("xclip", ["-selection", "clipboard", "-t", "image/png", "-i", A], {
                timeout: 5000
            })).code === 0) return {
            success: !0,
            message: "Screenshot copied to clipboard"
        };
        if ((await g6("xsel", ["--clipboard", "--input", "--type", "image/png"], {
                timeout: 5000
            })).code === 0) return {
            success: !0,
            message: "Screenshot copied to clipboard"
        };
        return {
            success: !1,
            message: "Failed to copy to clipboard. Please install xclip or xsel: sudo apt install xclip"
        }
    }
    if (Q === "windows") {
        let B = `Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.Clipboard]::SetImage([System.Drawing.Image]::FromFile('${A.replace(/'/g,"''")}'))`,
            G = await g6("powershell", ["-NoProfile", "-Command", B], {
                timeout: 5000
            });
        if (G.code === 0) return {
            success: !0,
            message: "Screenshot copied to clipboard"
        };
        return {
            success: !1,
            message: `Failed to copy to clipboard: ${G.stderr}`
        }
    }
    return {
        success: !1,
        message: `Screenshot to clipboard is not supported on ${Q}`
    }
}
