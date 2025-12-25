function bw0() {
    let A = DG(),
        Q = xDA.map((B) => `mcp__claude-in-chrome__${B.name}`);
    if (A) {
        let B = `"${process.execPath}" --chrome-native-host`;
        return se2(B).then((G) => re2(G)), {
            mcpConfig: {
                [Rk]: {
                    type: "stdio",
                    command: process.execPath,
                    args: ["--claude-in-chrome-mcp"],
                    scope: "dynamic"
                }
            },
            allowedTools: Q,
            systemPrompt: kw0
        }
    } else {
        let B = u07(require("url").pathToFileURL(__filename).href),
            G = x$(B, ".."),
            Z = x$(G, "cli.js");
        return se2(`"${process.execPath}" "${Z}" --chrome-native-host`).then((J) => re2(J)), {
            mcpConfig: {
                [Rk]: {
                    type: "stdio",
                    command: "node",
                    args: [`${Z}`, "--claude-in-chrome-mcp"],
                    scope: "dynamic"
                }
            },
            allowedTools: Q,
            systemPrompt: kw0
        }
    }
}
