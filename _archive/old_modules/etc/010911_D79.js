var D79 = O(() => {
    V79();
    cN0();
    Zs();
    w2();
    ws = l(JA(), 1);
    B67 = {
        type: "local-jsx",
        name: "mcp",
        description: "Manage MCP servers",
        isEnabled: () => !0,
        isHidden: !1,
        argumentHint: "[enable|disable [server-name]]",
        async call(A, Q, B) {
            if (B) {
                let G = B.trim().split(/\s+/);
                if (G[0] === "reconnect" && G[1]) return ws.default.createElement(pN0, {
                    serverName: G.slice(1).join(" "),
                    onComplete: A
                });
                if (G[0] === "enable" || G[0] === "disable") return ws.default.createElement(Q67, {
                    action: G[0],
                    target: G.length > 1 ? G.slice(1).join(" ") : "all",
                    onComplete: A
                })
            }
            return ws.default.createElement(dN0, {
                onComplete: A
            })
        },
        userFacingName() {
            return "mcp"
        }
    }, H79 = B67
});
