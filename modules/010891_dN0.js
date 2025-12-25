function dN0({
    onComplete: A
}) {
    let [Q] = LQ(), B = Q.mcp.clients, [G, Z] = L_.default.useState({
        type: "list"
    }), [Y, J] = L_.default.useState([]), X = L_.default.useMemo(() => B.filter((I) => I.name !== "ide").sort((I, W) => I.name.localeCompare(W.name)), [B]);
    switch (L_.default.useEffect(() => {
            async function I() {
                let W = await Promise.all(X.map(async (K) => {
                    let V = K.config.scope,
                        H = K.config.type === "sse",
                        D = K.config.type === "http",
                        F = K.config.type === "claudeai-proxy",
                        E = void 0;
                    if (H || D) {
                        let L = await new cBA(K.name, K.config).tokens();
                        E = Boolean(L)
                    }
                    let z = {
                        name: K.name,
                        client: K,
                        scope: V
                    };
                    if (F) return {
                        ...z,
                        transport: "claudeai-proxy",
                        isAuthenticated: !1,
                        config: K.config
                    };
                    else if (H) return {
                        ...z,
                        transport: "sse",
                        isAuthenticated: E,
                        config: K.config
                    };
                    else if (D) return {
                        ...z,
                        transport: "http",
                        isAuthenticated: E,
                        config: K.config
                    };
                    else return {
                        ...z,
                        transport: "stdio",
                        config: K.config
                    }
                }));
                J(W)
            }
            I()
        }, [X]), L_.useEffect(() => {
            if (Y.length === 0 && X.length > 0) return;
            if (Y.length === 0) A("No MCP servers configured. Please run /doctor if this is unexpected. Otherwise, run `claude mcp` or visit https://code.claude.com/docs/en/mcp to learn more.")
        }, [Y.length, X.length, A]), G.type) {
        case "list":
            return L_.default.createElement(jN0, {
                servers: Y,
                onSelectServer: (I) => Z({
                    type: "server-menu",
                    server: I
                }),
                onComplete: A
            });
        case "server-menu": {
            let I = TbA(Q.mcp.tools, G.server.name);
            if (G.server.transport === "stdio") return L_.default.createElement(SN0, {
                server: G.server,
                serverToolsCount: I.length,
                onViewTools: () => Z({
                    type: "server-tools",
                    server: G.server
                }),
                onCancel: () => Z({
                    type: "list"
                }),
                onComplete: A
            });
            else return L_.default.createElement(bN0, {
                server: G.server,
                serverToolsCount: I.length,
                onViewTools: () => Z({
                    type: "server-tools",
                    server: G.server
                }),
                onCancel: () => Z({
                    type: "list"
                }),
                onComplete: A
            })
        }
        case "server-tools":
            return L_.default.createElement(hN0, {
                server: G.server,
                onSelectTool: (I, W) => Z({
                    type: "server-tool-detail",
                    server: G.server,
                    toolIndex: W
                }),
                onBack: () => Z({
                    type: "server-menu",
                    server: G.server
                })
            });
        case "server-tool-detail": {
            let W = TbA(Q.mcp.tools, G.server.name)[G.toolIndex];
            if (!W) return Z({
                type: "server-tools",
                server: G.server
            }), null;
            return L_.default.createElement(uN0, {
                tool: W,
                server: G.server,
                onBack: () => Z({
                    type: "server-tools",
                    server: G.server
                })
            })
        }
    }
}
