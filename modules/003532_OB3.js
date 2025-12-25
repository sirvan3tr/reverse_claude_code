async function OB3(A) {
    let B = [],
        G = process.env.XDG_CONFIG_HOME;
    if (G) B.push(rE(G, "alacritty", "alacritty.toml"));
    else B.push(rE(X0A(), ".config", "alacritty", "alacritty.toml"));
    if (uYA() === "win32") {
        let J = process.env.APPDATA;
        if (J) B.push(rE(J, "alacritty", "alacritty.toml"))
    }
    let Z = null,
        Y = !1;
    for (let J of B)
        if (jA().existsSync(J)) {
            Z = J, Y = !0;
            break
        } if (!Z) Z = B[0] ?? null, Y = !1;
    if (!Z) throw Error("No valid config path found for Alacritty");
    try {
        let J = "";
        if (Y) {
            if (J = jA().readFileSync(Z, {
                    encoding: "utf-8"
                }), J.includes('mods = "Shift"') && J.includes('key = "Return"')) return `${sQ("warning",A)("Found existing Alacritty Shift+Enter key binding. Remove it to continue.")}${A9}${V1.dim(`See ${Z}`)}${A9}`;
            let I = mYA(4).toString("hex"),
                W = `${Z}.${I}.bak`;
            try {
                jA().copyFileSync(Z, W)
            } catch {
                return `${sQ("warning",A)("Error backing up existing Alacritty config. Bailing out.")}${A9}${V1.dim(`See ${Z}`)}${A9}${V1.dim(`Backup path: ${W}`)}${A9}`
            }
        } else {
            let I = Pi1(Z);
            if (!jA().existsSync(I)) jA().mkdirSync(I)
        }
        let X = J;
        if (J && !J.endsWith(`
`)) X += `
`;
        return X += `
[[keyboard.bindings]]
key = "Return"
mods = "Shift"
chars = "\\x1b\\r"
`, jA().writeFileSync(Z, X, {
            encoding: "utf-8",
            flush: !1
        }), `${sQ("success",A)("Installed Alacritty Shift+Enter key binding")}${A9}${sQ("success",A)("You may need to restart Alacritty for changes to take effect")}${A9}${V1.dim(`See ${Z}`)}${A9}`
    } catch (J) {
        throw t(J instanceof Error ? J : Error(String(J))), Error("Failed to install Alacritty Shift+Enter key binding")
    }
}

