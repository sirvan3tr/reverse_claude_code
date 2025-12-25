function jN0({
    servers: A,
    onSelectServer: Q,
    onComplete: B
}) {
    let [G] = A2();
    if (A.length === 0) return null;
    let Z = A.filter((L) => L.client.config.type !== "claudeai-proxy").sort((L, N) => L.name.localeCompare(N.name)),
        Y = [],
        J = Z.length > 0 && Y.length > 0,
        X = S8A(),
        I = A.some((L) => L.client.type === "failed"),
        W = (L) => {
            let N = "",
                M = "",
                R = "";
            if (L.client.type === "disabled") M = sQ("inactive", G)(G1.radioOff), N = "disabled · Enter to view details", R = `${M} ${N}`;
            else if (L.client.type === "connected") M = sQ("success", G)(G1.tick), N = "connected · Enter to view details", R = `${M} ${N}`;
            else if (L.client.type === "pending") {
                M = sQ("inactive", G)(G1.radioOff);
                let {
                    reconnectAttempt: j,
                    maxReconnectAttempts: P
                } = L.client;
                if (j && P) N = `reconnecting (${j}/${P})…`;
                else N = "connecting…";
                R = `${M} ${N}`
            } else if (L.client.type === "needs-auth") M = sQ("warning", G)(G1.triangleUpOutline), N = "needs authentication · Enter to login", R = `${M} ${N}`;
            else if (L.client.type === "failed") M = sQ("error", G)(G1.cross), N = "failed · Enter to view details", R = `${M} ${N}`;
            else M = sQ("error", G)(G1.cross), N = "failed", R = `${M} ${N}`;
            return {
                label: c7.default.createElement(C, {
                    bold: !0
                }, L.name),
                value: L.name,
                description: R,
                dimDescription: !1
            }
        },
        K = Z.map(W),
        V = Y.map(W),
        H = (L) => {
            let N = A.find((M) => M.name === L);
            if (N) Q(N)
        },
        D = () => {
            B("MCP dialog dismissed", {
                display: "system"
            })
        },
        F = K.length > 0,
        E = I ? c7.default.createElement(C, {
            dimColor: !0
        }, "※ Tip:", " ", X ? `Error logs will be shown inline. Log files are also saved in
  ${Mx.baseLogs()}` : `Run claude --debug to see logs inline, or view log files in
  ${Mx.baseLogs()}`) : null,
        z = c7.default.createElement(T, {
            flexDirection: "column",
            gap: 1
        }, c7.default.createElement(T, {
            flexDirection: "column"
        }, c7.default.createElement(C, {
            dimColor: !0
        }, "MCP Config locations (by scope):"), ["user", "project", "local"].map((L) => c7.default.createElement(T, {
            key: L,
            flexDirection: "column",
            marginLeft: 1
        }, c7.default.createElement(C, {
            dimColor: !0
        }, "• ", r4A(L), ":"), c7.default.createElement(T, {
            marginLeft: 2
        }, c7.default.createElement(C, {
            dimColor: !0
        }, "• ", lL(L)))))), c7.default.createElement(C, {
            dimColor: !0
        }, "Tip: Use /mcp enable or /mcp disable to quickly toggle all servers"), c7.default.createElement(C, {
            dimColor: !0
        }, "For help configuring MCP servers, see:", " ", c7.default.createElement(X9, {
            url: "https://code.claude.com/docs/en/mcp"
        }, "https://code.claude.com/docs/en/mcp"))),
        $ = c7.default.createElement(T, {
            flexDirection: "column",
            gap: 1
        }, c7.default.createElement(C, {
            dimColor: !0
        }, "MCP Config:", " ", c7.default.createElement(X9, {
            url: "https://claude.ai/settings/connectors"
        }, "https://claude.ai/settings/connectors")), c7.default.createElement(C, {
            dimColor: !0
        }, "Tip: Use /mcp enable or /mcp disable to quickly toggle all servers"), c7.default.createElement(C, {
            dimColor: !0
        }, "For help configuring MCP servers, see:", " ", c7.default.createElement(X9, {
            url: "https://code.claude.com/docs/en/mcp"
        }, "https://code.claude.com/docs/en/mcp")));
    return c7.default.createElement(T, {
        flexDirection: "column"
    }, c7.default.createElement(DH1, null), c7.default.createElement(I6, {
        title: "Manage MCP servers",
        subtitle: `${A.length} server${A.length===1?"":"s"}`,
        onCancel: D
    }, J ? c7.default.createElement(w_, {
        title: "MCP servers:",
        color: "permission"
    }, c7.default.createElement(fX, {
        title: "Claude Code"
    }, c7.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, c7.default.createElement(x0, {
        options: K,
        onChange: H,
        onCancel: D
    }), E, z)), c7.default.createElement(fX, {
        title: "claude.ai"
    }, c7.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, c7.default.createElement(x0, {
        options: V,
        onChange: H,
        onCancel: D
    }), E, $))) : c7.default.createElement(c7.default.Fragment, null, c7.default.createElement(x0, {
        options: F ? K : V,
        onChange: H,
        onCancel: D
    }), E, F ? z : $)))
}
