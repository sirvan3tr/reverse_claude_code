function UW7() {
    let A = kQ();
    if (!d$1.includes(A)) throw Error(`Unsupported platform: ${A} - Claude Desktop integration only works on macOS and WSL.`);
    if (A === "macos") return WR0.join(IH9.homedir(), "Library", "Application Support", "Claude", "claude_desktop_config.json");
    let Q = process.env.USERPROFILE ? process.env.USERPROFILE.replace(/\\/g, "/") : null;
    if (Q) {
        let G = `/mnt/c${Q.replace(/^[A-Z]:/,"")}/AppData/Roaming/Claude/claude_desktop_config.json`;
        if (jA().existsSync(G)) return G
    }
    try {
        if (jA().existsSync("/mnt/c/Users")) {
            let G = jA().readdirSync("/mnt/c/Users");
            for (let Z of G) {
                if (Z.name === "Public" || Z.name === "Default" || Z.name === "Default User" || Z.name === "All Users") continue;
                let Y = WR0.join("/mnt/c/Users", Z.name, "AppData", "Roaming", "Claude", "claude_desktop_config.json");
                if (jA().existsSync(Y)) return Y
            }
        }
    } catch (B) {
        t(B instanceof Error ? B : Error(String(B)))
    }
    throw Error("Could not find Claude Desktop config file in Windows. Make sure Claude Desktop is installed on Windows.")
}

