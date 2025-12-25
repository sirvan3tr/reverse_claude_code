function AD9({
    serverNames: A,
    onDone: Q
}) {
    function B(Z) {
        let Y = zQ() || {},
            J = Y.enabledMcpjsonServers || [],
            X = Y.disabledMcpjsonServers || [],
            [I, W] = Fe0(A, (K) => Z.includes(K));
        if (n("tengu_mcp_multidialog_choice", {
                approved: I.length,
                rejected: W.length
            }), I.length > 0) {
            let K = [...new Set([...J, ...I])];
            nB("localSettings", {
                enabledMcpjsonServers: K
            })
        }
        if (W.length > 0) {
            let K = [...new Set([...X, ...W])];
            nB("localSettings", {
                disabledMcpjsonServers: K
            })
        }
        Q()
    }
    let G = xQ();
    return x1((Z, Y) => {
        if (Y.escape) {
            let X = (zQ() || {}).disabledMcpjsonServers || [],
                I = [...new Set([...X, ...A])];
            nB("localSettings", {
                disabledMcpjsonServers: I
            }), Q();
            return
        }
    }), pz.default.createElement(pz.default.Fragment, null, pz.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1,
        borderStyle: "round",
        borderColor: "warning"
    }, pz.default.createElement(C, {
        bold: !0,
        color: "warning"
    }, A.length, " new MCP servers found in .mcp.json"), pz.default.createElement(C, null, "Select any you wish to enable."), pz.default.createElement(rD1, null), pz.default.createElement(pD1, {
        options: A.map((Z) => ({
            label: Z,
            value: Z
        })),
        defaultValue: A,
        onSubmit: B
    })), pz.default.createElement(T, {
        marginLeft: 3
    }, pz.default.createElement(C, {
        dimColor: !0
    }, G.pending ? pz.default.createElement(pz.default.Fragment, null, "Press ", G.keyName, " again to exit") : pz.default.createElement(uB, null, pz.default.createElement(M0, {
        shortcut: "Space",
        action: "select"
    }), pz.default.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    }), pz.default.createElement(M0, {
        shortcut: "Esc",
        action: "reject all"
    })))))
}
