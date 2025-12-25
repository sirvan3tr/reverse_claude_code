function BD9({
    serverName: A,
    onDone: Q
}) {
    function B(Z) {
        switch (n("tengu_mcp_dialog_choice", {
                choice: Z
            }), Z) {
            case "yes":
            case "yes_all": {
                let J = (zQ() || {}).enabledMcpjsonServers || [];
                if (!J.includes(A)) nB("localSettings", {
                    enabledMcpjsonServers: [...J, A]
                });
                if (Z === "yes_all") nB("localSettings", {
                    enableAllProjectMcpServers: !0
                });
                Q();
                break
            }
            case "no": {
                let J = (zQ() || {}).disabledMcpjsonServers || [];
                if (!J.includes(A)) nB("localSettings", {
                    disabledMcpjsonServers: [...J, A]
                });
                Q();
                break
            }
        }
    }
    let G = xQ();
    return x1((Z, Y) => {
        if (Y.escape) {
            Q();
            return
        }
    }), AO.default.createElement(AO.default.Fragment, null, AO.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1,
        borderStyle: "round",
        borderColor: "warning"
    }, AO.default.createElement(C, {
        bold: !0,
        color: "warning"
    }, "New MCP server found in .mcp.json: ", A), AO.default.createElement(rD1, null), AO.default.createElement(x0, {
        options: [{
            label: "Use this and all future MCP servers in this project",
            value: "yes_all"
        }, {
            label: "Use this MCP server",
            value: "yes"
        }, {
            label: "Continue without using this MCP server",
            value: "no"
        }],
        onChange: (Z) => B(Z),
        onCancel: () => B("no")
    })), AO.default.createElement(T, {
        marginLeft: 3
    }, AO.default.createElement(C, {
        dimColor: !0
    }, G.pending ? AO.default.createElement(AO.default.Fragment, null, "Press ", G.keyName, " again to exit") : AO.default.createElement(AO.default.Fragment, null, "Enter to confirm · Esc to reject"))))
}
