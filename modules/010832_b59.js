function b59({
    repoUrl: A,
    onSubmit: Q
}) {
    return x1((B, G) => {
        if (G.return) Q()
    }), rK.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1
    }, rK.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, rK.default.createElement(C, {
        bold: !0
    }, "Install the Claude GitHub App")), rK.default.createElement(T, {
        marginBottom: 1
    }, rK.default.createElement(C, null, "Opening browser to install the Claude GitHub App…")), rK.default.createElement(T, {
        marginBottom: 1
    }, rK.default.createElement(C, null, "If your browser doesn't open automatically, visit:")), rK.default.createElement(T, {
        marginBottom: 1
    }, rK.default.createElement(C, {
        underline: !0
    }, "https://github.com/apps/claude")), rK.default.createElement(T, {
        marginBottom: 1
    }, rK.default.createElement(C, null, "Please install the app for repository: ", rK.default.createElement(C, {
        bold: !0
    }, A))), rK.default.createElement(T, {
        marginBottom: 1
    }, rK.default.createElement(C, {
        dimColor: !0
    }, "Important: Make sure to grant access to this specific repository")), rK.default.createElement(T, null, rK.default.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Press Enter once you've installed the app", G1.ellipsis)), rK.default.createElement(T, {
        marginTop: 1
    }, rK.default.createElement(C, {
        dimColor: !0
    }, "Having trouble? See manual setup instructions at:", " ", rK.default.createElement(C, {
        color: "claude"
    }, nb))))
}
