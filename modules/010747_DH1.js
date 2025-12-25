function DH1() {
    let A = $W("user"),
        Q = $W("project"),
        B = $W("local"),
        G = $W("enterprise"),
        Z = [{
            scope: "user",
            config: A
        }, {
            scope: "project",
            config: Q
        }, {
            scope: "local",
            config: B
        }, {
            scope: "enterprise",
            config: G
        }],
        Y = Z.some(({
            config: X
        }) => HH1(X.errors, "fatal").length > 0),
        J = Z.some(({
            config: X
        }) => HH1(X.errors, "warning").length > 0);
    if (!Y && !J) return null;
    return CJ.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        marginBottom: 1
    }, CJ.default.createElement(C, {
        bold: !0
    }, "MCP Config Diagnostics"), CJ.default.createElement(T, {
        marginTop: 1
    }, CJ.default.createElement(C, {
        dimColor: !0
    }, "For help configuring MCP servers, see:", " ", CJ.default.createElement(X9, {
        url: "https://code.claude.com/docs/en/mcp"
    }, "https://code.claude.com/docs/en/mcp"))), Z.map(({
        scope: X,
        config: I
    }) => CJ.default.createElement(M47, {
        key: X,
        scope: X,
        parsingErrors: HH1(I.errors, "fatal"),
        warnings: HH1(I.errors, "warning")
    })))
}

