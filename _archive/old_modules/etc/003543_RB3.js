function RB3(A) {
    let Q = rE(X0A(), ".config", "zed"),
        B = rE(Q, "keymap.json");
    try {
        let G = "[]";
        if (!jA().existsSync(Q)) jA().mkdirSync(Q);
        if (jA().existsSync(B)) {
            if (G = jA().readFileSync(B, {
                    encoding: "utf-8"
                }), G.includes("shift-enter")) return `${sQ("warning",A)("Found existing Zed Shift+Enter key binding. Remove it to continue.")}${A9}${V1.dim(`See ${B}`)}${A9}`;
            let Y = mYA(4).toString("hex"),
                J = `${B}.${Y}.bak`;
            try {
                jA().copyFileSync(B, J)
            } catch {
                return `${sQ("warning",A)("Error backing up existing Zed keymap. Bailing out.")}${A9}${V1.dim(`See ${B}`)}${A9}${V1.dim(`Backup path: ${J}`)}${A9}`
            }
        }
        let Z;
        try {
            if (Z = JSON.parse(G), !Array.isArray(Z)) Z = []
        } catch {
            Z = []
        }
        return Z.push({
            context: "Terminal",
            bindings: {
                "shift-enter": ["terminal::SendText", "\x1B\r"]
            }
        }), jA().writeFileSync(B, JSON.stringify(Z, null, 2) + `
`, {
            encoding: "utf-8",
            flush: !1
        }), `${sQ("success",A)("Installed Zed Shift+Enter key binding")}${A9}${V1.dim(`See ${B}`)}${A9}`
    } catch (G) {
        throw t(G instanceof Error ? G : Error(String(G))), Error("Failed to install Zed Shift+Enter key binding")
    }
}
