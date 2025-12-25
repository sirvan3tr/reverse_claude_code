function SN0({
    server: A,
    serverToolsCount: Q,
    onViewTools: B,
    onCancel: G,
    onComplete: Z
}) {
    let [Y] = A2(), J = xQ(), [X] = LQ(), I = zDA(), W = Gs(), [K, V] = K6.useState(!1), H = K6.default.useCallback(async () => {
        let z = A.client.type !== "disabled";
        try {
            await W(A.name), G()
        } catch ($) {
            Z(`Failed to ${z?"disable":"enable"} MCP server '${A.name}': ${$ instanceof Error?$.message:String($)}`)
        }
    }, [A.client.type, A.name, W, G, Z]), D = String(A.name).charAt(0).toUpperCase() + String(A.name).slice(1), F = wH1(X.mcp.commands, A.name).length, E = [];
    if (A.client.type !== "disabled" && Q > 0) E.push({
        label: "View tools",
        value: "tools"
    });
    if (A.client.type !== "disabled") E.push({
        label: "Reconnect",
        value: "reconnectMcpServer"
    });
    if (E.push({
            label: A.client.type !== "disabled" ? "Disable" : "Enable",
            value: "toggle-enabled"
        }), E.length === 0) E.push({
        label: "Back",
        value: "back"
    });
    if (K) return K6.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1
    }, K6.default.createElement(C, {
        color: "text"
    }, "Reconnecting to ", K6.default.createElement(C, {
        bold: !0
    }, A.name)), K6.default.createElement(T, null, K6.default.createElement(b9, null), K6.default.createElement(C, null, " Restarting MCP server process")), K6.default.createElement(C, {
        dimColor: !0
    }, "This may take a few moments."));
    return K6.default.createElement(K6.default.Fragment, null, K6.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, K6.default.createElement(T, {
        marginBottom: 1
    }, K6.default.createElement(C, {
        bold: !0
    }, D, " MCP Server")), K6.default.createElement(T, {
        flexDirection: "column",
        gap: 0
    }, K6.default.createElement(T, null, K6.default.createElement(C, {
        bold: !0
    }, "Status: "), A.client.type === "disabled" ? K6.default.createElement(C, null, sQ("inactive", Y)(G1.radioOff), " disabled") : A.client.type === "connected" ? K6.default.createElement(C, null, sQ("success", Y)(G1.tick), " connected") : A.client.type === "pending" ? K6.default.createElement(K6.default.Fragment, null, K6.default.createElement(C, {
        dimColor: !0
    }, G1.radioOff), K6.default.createElement(C, null, " connecting…")) : K6.default.createElement(C, null, sQ("error", Y)(G1.cross), " failed")), K6.default.createElement(T, null, K6.default.createElement(C, {
        bold: !0
    }, "Command: "), K6.default.createElement(C, {
        dimColor: !0
    }, A.config.command)), A.config.args && A.config.args.length > 0 && K6.default.createElement(T, null, K6.default.createElement(C, {
        bold: !0
    }, "Args: "), K6.default.createElement(C, {
        dimColor: !0
    }, A.config.args.join(" "))), K6.default.createElement(T, null, K6.default.createElement(C, {
        bold: !0
    }, "Config location: "), K6.default.createElement(C, {
        dimColor: !0
    }, lL(YKA(A.name)?.scope ?? "dynamic"))), A.client.type === "connected" && K6.default.createElement($H1, {
        serverToolsCount: Q,
        serverPromptsCount: F,
        serverResourcesCount: X.mcp.resources[A.name]?.length || 0
    }), A.client.type === "connected" && Q > 0 && K6.default.createElement(T, null, K6.default.createElement(C, {
        bold: !0
    }, "Tools: "), K6.default.createElement(C, {
        dimColor: !0
    }, Q, " tools"))), E.length > 0 && K6.default.createElement(T, {
        marginTop: 1
    }, K6.default.createElement(x0, {
        options: E,
        onChange: async (z) => {
            if (z === "tools") B();
            else if (z === "reconnectMcpServer") {
                V(!0);
                try {
                    let $ = await I(A.name),
                        {
                            message: L
                        } = UH1($, A.name);
                    Z?.(L)
                } catch ($) {
                    Z?.(jbA($, A.name))
                } finally {
                    V(!1)
                }
            } else if (z === "toggle-enabled") await H();
            else if (z === "back") G()
        },
        onCancel: G
    }))), K6.default.createElement(T, {
        marginLeft: 3
    }, K6.default.createElement(C, {
        dimColor: !0
    }, J.pending ? K6.default.createElement(K6.default.Fragment, null, "Press ", J.keyName, " again to exit") : K6.default.createElement(K6.default.Fragment, null, "Esc to go back"))))
}
