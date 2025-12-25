function qA2({
    onDone: A,
    installationStatus: Q
}) {
    let B = xQ();
    sr3(), x1((W, K) => {
        if (K.escape || K.return) A()
    });
    let G = Q?.ideType ?? XWA(),
        Z = XP(G),
        Y = oH(G),
        J = Q?.installedVersion,
        X = Z ? "plugin" : "extension",
        I = DQ.platform === "darwin" ? "Cmd+Option+K" : "Ctrl+Alt+K";
    return nG.default.createElement(nG.default.Fragment, null, nG.default.createElement(T, {
        flexDirection: "column"
    }, nG.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: "ide",
        paddingLeft: 1,
        paddingRight: 1,
        gap: 1
    }, nG.default.createElement(T, null, nG.default.createElement(C, {
        color: "claude"
    }, "✻ "), nG.default.createElement(T, {
        flexDirection: "column"
    }, nG.default.createElement(C, null, "Welcome to ", nG.default.createElement(C, {
        bold: !0
    }, "Claude Code"), " for", " ", nG.default.createElement(C, {
        color: "ide",
        bold: !0
    }, Y)), J && nG.default.createElement(C, {
        dimColor: !0
    }, "installed ", X, " v", J))), nG.default.createElement(T, {
        flexDirection: "column",
        paddingLeft: 1,
        gap: 1
    }, nG.default.createElement(C, null, "• Claude has context of", " ", nG.default.createElement(C, {
        color: "suggestion"
    }, "⧉ open files"), " and", " ", nG.default.createElement(C, {
        color: "suggestion"
    }, "⧉ selected lines")), nG.default.createElement(C, null, "• Review Claude Code's changes", " ", nG.default.createElement(C, {
        color: "diffAddedWord"
    }, "+11"), " ", nG.default.createElement(C, {
        color: "diffRemovedWord"
    }, "-22"), " in the comfort of your IDE"), nG.default.createElement(C, null, "• Cmd+Esc", nG.default.createElement(C, {
        dimColor: !0
    }, " for Quick Launch")), nG.default.createElement(C, null, "• ", I, nG.default.createElement(C, {
        dimColor: !0
    }, " to reference files or lines in your input")))), nG.default.createElement(T, {
        marginLeft: 3
    }, nG.default.createElement(C, {
        dimColor: !0
    }, B.pending ? nG.default.createElement(nG.default.Fragment, null, "Press ", B.keyName, " again to exit") : nG.default.createElement(nG.default.Fragment, null, "Press Enter to continue")))))
}

