function T59({
    currentRepo: A,
    useCurrentRepo: Q,
    repoUrl: B,
    onRepoUrlChange: G,
    onSubmit: Z,
    onToggleUseCurrentRepo: Y
}) {
    let [J, X] = oK.useState(0), [I, W] = oK.useState(!1), V = KB().columns, H = () => {
        if (!(Q ? A : B)?.trim()) {
            W(!0);
            return
        }
        Z()
    };
    return x1((D, F) => {
        if (F.upArrow) Y(!0), W(!1);
        else if (F.downArrow) Y(!1), W(!1);
        else if (F.return) H()
    }), oK.default.createElement(oK.default.Fragment, null, oK.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1
    }, oK.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, oK.default.createElement(C, {
        bold: !0
    }, "Install GitHub App"), oK.default.createElement(C, {
        dimColor: !0
    }, "Select GitHub repository")), A && oK.default.createElement(T, {
        marginBottom: 1
    }, oK.default.createElement(C, {
        bold: Q,
        color: Q ? "permission" : void 0
    }, Q ? "> " : "  ", "Use current repository: ", A)), oK.default.createElement(T, {
        marginBottom: 1
    }, oK.default.createElement(C, {
        bold: !Q || !A,
        color: !Q || !A ? "permission" : void 0
    }, !Q || !A ? "> " : "  ", A ? "Enter a different repository" : "Enter repository")), (!Q || !A) && oK.default.createElement(T, {
        marginLeft: 2,
        marginBottom: 1
    }, oK.default.createElement(C6, {
        value: B,
        onChange: (D) => {
            G(D), W(!1)
        },
        onSubmit: H,
        focus: !0,
        placeholder: "Enter a repo as owner/repo or https://github.com/owner/repo…",
        columns: V,
        cursorOffset: J,
        onChangeCursorOffset: X,
        showCursor: !0
    }))), I && oK.default.createElement(T, {
        marginLeft: 3,
        marginBottom: 1
    }, oK.default.createElement(C, {
        color: "error"
    }, "Please enter a repository name to continue")), oK.default.createElement(T, {
        marginLeft: 3
    }, oK.default.createElement(C, {
        dimColor: !0
    }, A ? "↑/↓ to select · " : "", "Enter to continue")))
}
