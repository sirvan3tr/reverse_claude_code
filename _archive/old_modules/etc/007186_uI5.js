function uI5({
    title: A,
    subtitle: Q,
    children: B,
    onCancel: G,
    color: Z = "permission",
    borderDimColor: Y = !0,
    hideInputGuide: J,
    hideBorder: X
}) {
    let I = xQ();
    return x1((W, K) => {
        if (K.escape) {
            G();
            return
        }
    }), fF.default.createElement(fF.default.Fragment, null, fF.default.createElement(T, {
        flexDirection: "column",
        paddingBottom: 1
    }, !X && fF.default.createElement($8, {
        dividerColor: Z,
        dividerDimColor: Y
    }), fF.default.createElement(T, {
        flexDirection: "column",
        paddingX: X ? 0 : 1,
        gap: 1
    }, fF.default.createElement(T, {
        flexDirection: "column"
    }, fF.default.createElement(C, {
        bold: !0,
        color: Z
    }, A), Q && fF.default.createElement(C, {
        dimColor: !0
    }, Q)), B)), !J && fF.default.createElement(T, {
        paddingX: X ? 0 : 1
    }, fF.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, I.pending ? fF.default.createElement(fF.default.Fragment, null, "Press ", I.keyName, " again to exit") : fF.default.createElement(uB, null, fF.default.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    }), fF.default.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })))))
}
