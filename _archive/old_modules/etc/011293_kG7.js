function kG7({
    plugin: A,
    marketplace: Q
}) {
    let [B, G] = dW.useState(null), [Z, Y] = dW.useState(!0), [J, X] = dW.useState(null);
    if (dW.useEffect(() => {
            async function W() {
                try {
                    let V = (await W$(Q)).plugins.find((H) => H.name === A.name);
                    if (V) {
                        let H = [];
                        if (A.commandsPath) H.push(A.commandsPath);
                        if (A.commandsPaths) H.push(...A.commandsPaths);
                        let D = [];
                        for (let M of H)
                            if (typeof M === "string") {
                                let R = await TX9(M);
                                D.push(...R)
                            } let F = [];
                        if (A.agentsPath) F.push(A.agentsPath);
                        if (A.agentsPaths) F.push(...A.agentsPaths);
                        let E = [];
                        for (let M of F)
                            if (typeof M === "string") {
                                let R = await TX9(M);
                                E.push(...R)
                            } let z = [];
                        if (A.skillsPath) z.push(A.skillsPath);
                        if (A.skillsPaths) z.push(...A.skillsPaths);
                        let $ = [];
                        for (let M of z)
                            if (typeof M === "string") {
                                let R = await vG7(M);
                                $.push(...R)
                            } let L = [];
                        if (A.hooksConfig) L.push(Object.keys(A.hooksConfig));
                        if (V.hooks) L.push(V.hooks);
                        let N = [];
                        if (A.mcpServers) N.push(Object.keys(A.mcpServers));
                        if (V.mcpServers) N.push(V.mcpServers);
                        G({
                            commands: D.length > 0 ? D : null,
                            agents: E.length > 0 ? E : null,
                            skills: $.length > 0 ? $ : null,
                            hooks: L.length > 0 ? L : null,
                            mcpServers: N.length > 0 ? N : null
                        })
                    } else X(`Plugin ${A.name} not found in marketplace`)
                } catch (K) {
                    X(K instanceof Error ? K.message : "Failed to load components")
                } finally {
                    Y(!1)
                }
            }
            W()
        }, [A.name, A.commandsPath, A.commandsPaths, A.agentsPath, A.agentsPaths, A.skillsPath, A.skillsPaths, A.hooksConfig, A.mcpServers, Q]), Z) return null;
    if (J) return $0.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, $0.createElement(C, {
        bold: !0
    }, "Components:"), $0.createElement(C, {
        dimColor: !0
    }, "Error: ", J));
    if (!B) return null;
    if (!(B.commands || B.agents || B.skills || B.hooks || B.mcpServers)) return null;
    return $0.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, $0.createElement(C, {
        bold: !0
    }, "Installed components:"), B.commands ? $0.createElement(C, {
        dimColor: !0
    }, "• Commands:", " ", typeof B.commands === "string" ? B.commands : Array.isArray(B.commands) ? B.commands.join(", ") : Object.keys(B.commands).join(", ")) : null, B.agents ? $0.createElement(C, {
        dimColor: !0
    }, "• Agents:", " ", typeof B.agents === "string" ? B.agents : Array.isArray(B.agents) ? B.agents.join(", ") : Object.keys(B.agents).join(", ")) : null, B.skills ? $0.createElement(C, {
        dimColor: !0
    }, "• Skills:", " ", typeof B.skills === "string" ? B.skills : Array.isArray(B.skills) ? B.skills.join(", ") : Object.keys(B.skills).join(", ")) : null, B.hooks ? $0.createElement(C, {
        dimColor: !0
    }, "• Hooks:", " ", typeof B.hooks === "string" ? B.hooks : Array.isArray(B.hooks) ? B.hooks.map(String).join(", ") : typeof B.hooks === "object" && B.hooks !== null ? Object.keys(B.hooks).join(", ") : String(B.hooks)) : null, B.mcpServers ? $0.createElement(C, {
        dimColor: !0
    }, "• MCP Servers:", " ", typeof B.mcpServers === "string" ? B.mcpServers : Array.isArray(B.mcpServers) ? B.mcpServers.map(String).join(", ") : typeof B.mcpServers === "object" && B.mcpServers !== null ? Object.keys(B.mcpServers).join(", ") : String(B.mcpServers)) : null)
}
