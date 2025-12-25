function Vg5(A, Q, B = "flagSettings") {
    try {
        let G = xy2.parse(Q),
            Z = z2A(G.tools),
            Y = G.disallowedTools !== void 0 ? z2A(G.disallowedTools) : void 0,
            J = G.prompt;
        return {
            agentType: A,
            whenToUse: G.description,
            ...Z !== void 0 ? {
                tools: Z
            } : {},
            ...Y !== void 0 ? {
                disallowedTools: Y
            } : {},
            getSystemPrompt: () => J,
            source: B,
            ...G.model ? {
                model: G.model
            } : {},
            ...G.permissionMode ? {
                permissionMode: G.permissionMode
            } : {}
        }
    } catch (G) {
        let Z = G instanceof Error ? G.message : String(G);
        return k(`Error parsing agent '${A}' from JSON: ${Z}`), t(G instanceof Error ? G : Error(String(G))), null
    }
}

