function N47(A) {
    let {
        categories: Q,
        totalTokens: B,
        rawMaxTokens: G,
        percentage: Z,
        model: Y,
        memoryFiles: J,
        mcpTools: X,
        agents: I,
        skills: W,
        messageBreakdown: K
    } = A, V = `## Context Usage

`;
    V += `**Model:** ${Y}  
`, V += `**Tokens:** ${dd(B)} / ${dd(G)} (${Z}%)

`;
    let H = Q.filter((D) => D.tokens > 0 && D.name !== "Free space" && D.name !== "Autocompact buffer");
    if (H.length > 0) {
        V += `### Categories

`, V += `| Category | Tokens | Percentage |
`, V += `|----------|--------|------------|
`;
        for (let E of H) {
            let z = (E.tokens / G * 100).toFixed(1);
            V += `| ${E.name} | ${dd(E.tokens)} | ${z}% |
`
        }
        let D = Q.find((E) => E.name === "Free space");
        if (D && D.tokens > 0) {
            let E = (D.tokens / G * 100).toFixed(1);
            V += `| Free space | ${dd(D.tokens)} | ${E}% |
`
        }
        let F = Q.find((E) => E.name === "Autocompact buffer");
        if (F && F.tokens > 0) {
            let E = (F.tokens / G * 100).toFixed(1);
            V += `| Autocompact buffer | ${dd(F.tokens)} | ${E}% |
`
        }
        V += `
`
    }
    if (X.length > 0) {
        V += `### MCP Tools

`, V += `| Tool | Server | Tokens |
`, V += `|------|--------|--------|
`;
        for (let D of X) V += `| ${D.name} | ${D.serverName} | ${dd(D.tokens)} |
`;
        V += `
`
    }
    if (I.length > 0) {
        V += `### Custom Agents

`, V += `| Agent Type | Source | Tokens |
`, V += `|------------|--------|--------|
`;
        for (let D of I) {
            let F;
            switch (D.source) {
                case "projectSettings":
                    F = "Project";
                    break;
                case "userSettings":
                    F = "User";
                    break;
                case "localSettings":
                    F = "Local";
                    break;
                case "flagSettings":
                    F = "Flag";
                    break;
                case "policySettings":
                    F = "Policy";
                    break;
                case "plugin":
                    F = "Plugin";
                    break;
                case "built-in":
                    F = "Built-in";
                    break;
                default:
                    F = String(D.source)
            }
            V += `| ${D.agentType} | ${F} | ${dd(D.tokens)} |
`
        }
        V += `
`
    }
    if (J.length > 0) {
        V += `### Memory Files

`, V += `| Type | Path | Tokens |
`, V += `|------|------|--------|
`;
        for (let D of J) V += `| ${D.type} | ${D.path} | ${dd(D.tokens)} |
`;
        V += `
`
    }
    if (W && W.tokens > 0 && W.skillDetails.length > 0) {
        V += `### Skills

`, V += `| Skill | Source | Tokens |
`, V += `|-------|--------|--------|
`;
        for (let D of W.skillDetails) V += `| ${D.name} | ${UA1(D.source)} | ${dd(D.tokens)} |
`;
        V += `
`
    }
    return V
}
