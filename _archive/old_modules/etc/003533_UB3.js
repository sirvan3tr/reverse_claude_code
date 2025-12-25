async function UB3(A) {
    let B = rE(X0A(), ".wezterm.lua");
    try {
        let G = "",
            Z = !1;
        if (jA().existsSync(B)) {
            if (Z = !0, G = jA().readFileSync(B, {
                    encoding: "utf-8"
                }), G.includes('mods="SHIFT"') && G.includes('key="Enter"')) return `${sQ("warning",A)("Found existing WezTerm Shift+Enter key binding. Remove it to continue.")}${A9}${V1.dim(`See ${B}`)}${A9}`;
            let Y = mYA(4).toString("hex"),
                J = `${B}.${Y}.bak`;
            try {
                jA().copyFileSync(B, J)
            } catch (X) {
                return t(X instanceof Error ? X : Error(String(X))), `${sQ("warning",A)("Error backing up existing WezTerm config. Bailing out.")}${A9}${V1.dim(`See ${B}`)}${A9}${V1.dim(`Backup path: ${J}`)}${A9}`
            }
        }
        if (!Z) G = `local wezterm = require 'wezterm'
local config = wezterm.config_builder()

config.keys = {
  {key="Enter", mods="SHIFT", action=wezterm.action{SendString="\\x1b\\r"}},
}

return config
`;
        else {
            let Y = G.match(/config\.keys\s*=\s*\{([^}]*)\}/s);
            if (Y) {
                let J = Y[1] ?? "",
                    X = J.trim() ? `${J.trim()},
  {key="Enter", mods="SHIFT", action=wezterm.action{SendString="\\x1b\\r"}},` : `
  {key="Enter", mods="SHIFT", action=wezterm.action{SendString="\\x1b\\r"}},
`;
                G = G.replace(/config\.keys\s*=\s*\{[^}]*\}/s, `config.keys = {${X}}`)
            } else if (G.match(/return\s+config/s)) G = G.replace(/return\s+config/s, `config.keys = {
  {key="Enter", mods="SHIFT", action=wezterm.action{SendString="\\x1b\\r"}},
}

return config`);
            else G += `
config.keys = {
  {key="Enter", mods="SHIFT", action=wezterm.action{SendString="\\x1b\\r"}},
}
`
        }
        return jA().writeFileSync(B, G, {
            encoding: "utf-8",
            flush: !1
        }), `${sQ("success",A)("Installed WezTerm Shift+Enter key binding")}${A9}${sQ("success",A)("You may need to restart WezTerm for changes to take effect")}${A9}${V1.dim(`See ${B}`)}${A9}`
    } catch (G) {
        throw t(G instanceof Error ? G : Error(String(G))), Error("Failed to install WezTerm Shift+Enter key binding")
    }
}
