function p07() {
    let A = kQ(),
        Q = QA9();
    switch (A) {
        case "macos":
            return x$(Q, "Library", "Application Support", "Google", "Chrome", "NativeMessagingHosts");
        case "linux":
            return x$(Q, ".config", "google-chrome", "NativeMessagingHosts");
        case "windows": {
            let B = process.env.APPDATA || x$(Q, "AppData", "Local");
            return x$(B, "Claude Code", "ChromeNativeHost")
        }
        case "wsl":
        default:
            return null
    }
}
