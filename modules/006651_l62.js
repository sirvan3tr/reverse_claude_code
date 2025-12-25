function l62(A, Q, B, G, Z) {
    let Y = jA();
    if (Ex(Y, A, Z)) return null;
    try {
        let J = Y.readFileSync(A, {
                encoding: "utf-8"
            }),
            {
                frontmatter: X,
                content: I
            } = NV(J),
            W = X.name || O65(A).replace(/\.md$/, ""),
            V = [Q, ...B, W].join(":"),
            H = X.description || X["when-to-use"] || `Agent from ${Q} plugin`,
            D = z2A(X.tools),
            F = qP(X.skills),
            E = X.color,
            z = X.model,
            $ = X.forkContext,
            L = I.trim();
        return {
            agentType: V,
            whenToUse: H,
            tools: D,
            ...F !== void 0 ? {
                skills: F
            } : {},
            getSystemPrompt: () => L,
            source: "plugin",
            color: E,
            model: z,
            filename: W,
            plugin: G,
            ...{}
        }
    } catch (J) {
        return k(`Failed to load agent from ${A}: ${J}`, {
            level: "error"
        }), null
    }
}

