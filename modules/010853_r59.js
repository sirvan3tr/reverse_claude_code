function r59({
    warnings: A,
    onContinue: Q
}) {
    return x1((B, G) => {
        if (G.return) Q()
    }), QE.default.createElement(QE.default.Fragment, null, QE.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1
    }, QE.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, QE.default.createElement(C, {
        bold: !0
    }, G1.warning, " Setup Warnings"), QE.default.createElement(C, {
        dimColor: !0
    }, "We found some potential issues, but you can continue anyway")), A.map((B, G) => QE.default.createElement(T, {
        key: G,
        flexDirection: "column",
        marginBottom: 1
    }, QE.default.createElement(C, {
        color: "warning",
        bold: !0
    }, B.title), QE.default.createElement(C, null, B.message), B.instructions.length > 0 && QE.default.createElement(T, {
        flexDirection: "column",
        marginLeft: 2,
        marginTop: 1
    }, B.instructions.map((Z, Y) => QE.default.createElement(C, {
        key: Y,
        dimColor: !0
    }, "• ", Z))))), QE.default.createElement(T, {
        marginTop: 1
    }, QE.default.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Press Enter to continue anyway, or Ctrl+C to exit and fix issues")), QE.default.createElement(T, {
        marginTop: 1
    }, QE.default.createElement(C, {
        dimColor: !0
    }, "You can also try the manual setup steps if needed:", " ", QE.default.createElement(C, {
        color: "claude"
    }, nb)))))
}
