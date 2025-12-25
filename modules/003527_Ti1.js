function Ti1(A = "VSCode", Q) {
    let B = A === "VSCode" ? "Code" : A,
        G = rE(X0A(), uYA() === "win32" ? rE("AppData", "Roaming", B, "User") : uYA() === "darwin" ? rE("Library", "Application Support", B, "User") : rE(".config", B, "User")),
        Z = rE(G, "keybindings.json");
    try {
        let Y = "[]",
            J = [];
        if (!jA().existsSync(G)) jA().mkdirSync(G);
        if (jA().existsSync(Z)) {
            Y = jA().readFileSync(Z, {
                encoding: "utf-8"
            }), J = xBQ(Y) ?? [];
            let K = mYA(4).toString("hex"),
                V = `${Z}.${K}.bak`;
            try {
                jA().copyFileSync(Z, V)
            } catch {
                return `${sQ("warning",Q)(`Error backing up existing ${A} terminal keybindings. Bailing out.`)}${A9}${V1.dim(`See ${Z}`)}${A9}${V1.dim(`Backup path: ${V}`)}${A9}`
            }
        }
        if (J.find((K) => K.key === "shift+enter" && K.command === "workbench.action.terminal.sendSequence" && K.when === "terminalFocus")) return `${sQ("warning",Q)(`Found existing ${A} terminal Shift+Enter key binding. Remove it to continue.`)}${A9}${V1.dim(`See ${Z}`)}${A9}`;
        let W = yBQ(Y, {
            key: "shift+enter",
            command: "workbench.action.terminal.sendSequence",
            args: {
                text: "\x1B\r"
            },
            when: "terminalFocus"
        });
        return jA().writeFileSync(Z, W, {
            encoding: "utf-8",
            flush: !1
        }), `${sQ("success",Q)(`Installed ${A} terminal Shift+Enter key binding`)}${A9}${V1.dim(`See ${Z}`)}${A9}`
    } catch (Y) {
        throw t(Y instanceof Error ? Y : Error(String(Y))), Error(`Failed to install ${A} terminal Shift+Enter key binding`)
    }
}
