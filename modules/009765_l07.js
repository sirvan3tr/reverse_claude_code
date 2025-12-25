function l07() {
    let A = kQ(),
        Q = QA9();
    switch (A) {
        case "macos":
            return x$(Q, "Library", "Application Support", "Google", "Chrome");
        case "windows": {
            let B = x$(Q, "AppData", "Local");
            return x$(B, "Google", "Chrome", "User Data")
        }
        case "linux":
            return x$(Q, ".config", "google-chrome");
        default:
            return null
    }
}
