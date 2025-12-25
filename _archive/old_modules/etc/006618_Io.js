function Io() {
    let A = kQ(),
        Q = T62.homedir(),
        B = {
            HOME: Q,
            DESKTOP: D2A.join(Q, "Desktop"),
            DOCUMENTS: D2A.join(Q, "Documents"),
            DOWNLOADS: D2A.join(Q, "Downloads")
        };
    switch (A) {
        case "windows": {
            let G = process.env.USERPROFILE || Q;
            return {
                HOME: Q,
                DESKTOP: D2A.join(G, "Desktop"),
                DOCUMENTS: D2A.join(G, "Documents"),
                DOWNLOADS: D2A.join(G, "Downloads")
            }
        }
        case "linux":
        case "wsl":
            return {
                HOME: Q, DESKTOP: process.env.XDG_DESKTOP_DIR || B.DESKTOP, DOCUMENTS: process.env.XDG_DOCUMENTS_DIR || B.DOCUMENTS, DOWNLOADS: process.env.XDG_DOWNLOAD_DIR || B.DOWNLOADS
            };
        case "macos":
        default: {
            if (A === "unknown") k("Unknown platform detected, using default paths");
            return B
        }
    }
}
