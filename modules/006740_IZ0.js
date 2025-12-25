function IZ0() {
    if (!UV("projectSettings")) return {
        servers: {},
        errors: []
    };
    let A = jA(),
        Q = m51(t1(), ".mcp.json");
    if (!A.existsSync(Q)) return {
        servers: {},
        errors: []
    };
    let {
        config: B,
        errors: G
    } = ZKA({
        filePath: Q,
        expandVars: !0,
        scope: "project"
    });
    return {
        servers: B?.mcpServers ? LPA(B.mcpServers, "project") : {},
        errors: G || []
    }
}

