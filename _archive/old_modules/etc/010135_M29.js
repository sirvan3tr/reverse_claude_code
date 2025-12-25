function M29({
    mcpClients: A = []
}) {
    let {
        addNotification: Q
    } = l8();
    O29.useEffect(() => {
        let B = A.filter((Z) => Z.type === "failed" && Z.config.type !== "sse-ide" && Z.config.type !== "ws-ide" && Z.config.type !== "claudeai-proxy"),
            G = A.filter((Z) => Z.type === "needs-auth" && Z.config.type !== "claudeai-proxy");
        if (B.length === 0 && G.length === 0) return;
        if (B.length > 0) Q({
            key: "mcp-failed",
            jsx: ND.createElement(ND.Fragment, null, ND.createElement(C, {
                color: "error"
            }, B.length, " MCP", " ", B.length === 1 ? "server" : "servers", " failed"), ND.createElement(C, {
                dimColor: !0
            }, " · /mcp for info")),
            priority: "medium"
        });
        if (G.length) Q({
            key: "mcp-needs-auth",
            jsx: ND.createElement(ND.Fragment, null, ND.createElement(C, {
                color: "warning"
            }, G.length, " MCP", " ", G.length === 1 ? "server needs" : "servers need", " ", "auth"), ND.createElement(C, {
                dimColor: !0
            }, " · /mcp for info")),
            priority: "medium"
        })
    }, [Q, A])
}
