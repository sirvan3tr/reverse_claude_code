function w89({
    onCancel: A,
    onSubmit: Q,
    ruleBehavior: B
}) {
    let [G, Z] = tq0.useState(""), [Y, J] = tq0.useState(0), X = xQ();
    x1((V, H) => {
        if (H.escape) A()
    });
    let {
        columns: I
    } = KB(), W = I - 6, K = (V) => {
        let H = V.trim();
        if (H.length === 0) return;
        let D = gM(H);
        Q(D, B)
    };
    return p7.createElement(p7.Fragment, null, p7.createElement(T, {
        flexDirection: "column",
        gap: 1,
        borderStyle: "round",
        paddingLeft: 1,
        paddingRight: 1,
        borderColor: "permission"
    }, p7.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Add ", B, " permission rule"), p7.createElement(T, {
        flexDirection: "column"
    }, p7.createElement(C, null, "Permission rules are a tool name, optionally followed by a specifier in parentheses.", p7.createElement(IW, null), "e.g.,", " ", p7.createElement(C, {
        bold: !0
    }, s5({
        toolName: $D.name
    })), p7.createElement(C, {
        bold: !1
    }, " or "), p7.createElement(C, {
        bold: !0
    }, s5({
        toolName: M9.name,
        ruleContent: "ls:*"
    }))), p7.createElement(T, {
        borderDimColor: !0,
        borderStyle: "round",
        marginY: 1,
        paddingLeft: 1
    }, p7.createElement(C6, {
        showCursor: !0,
        value: G,
        onChange: Z,
        onSubmit: K,
        placeholder: `Enter permission rule${G1.ellipsis}`,
        columns: W,
        cursorOffset: Y,
        onChangeCursorOffset: J
    })))), p7.createElement(T, {
        marginLeft: 3
    }, X.pending ? p7.createElement(C, {
        dimColor: !0
    }, "Press ", X.keyName, " again to exit") : p7.createElement(C, {
        dimColor: !0
    }, "Enter to submit · Esc to cancel")))
}
