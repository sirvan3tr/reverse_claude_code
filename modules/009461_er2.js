function er2({
    config: A,
    actualWidth: Q
}) {
    let {
        title: B,
        lines: G,
        footer: Z,
        emptyMessage: Y,
        customContent: J
    } = A, X = "  ", I = Math.max(0, ...G.map((W) => W.timestamp ? W.timestamp.length : 0));
    return RG.createElement(T, {
        flexDirection: "column",
        width: Q
    }, RG.createElement(C, {
        bold: !0,
        color: "claude"
    }, B), J ? RG.createElement(RG.Fragment, null, J.content, Z && RG.createElement(C, {
        dimColor: !0,
        italic: !0
    }, r5(Z, Q))) : G.length === 0 && Y ? RG.createElement(C, {
        dimColor: !0
    }, r5(Y, Q)) : RG.createElement(RG.Fragment, null, G.map((W, K) => {
        let V = Math.max(10, Q - (I > 0 ? I + 2 : 0));
        return RG.createElement(C, {
            key: K
        }, I > 0 && RG.createElement(RG.Fragment, null, RG.createElement(C, {
            dimColor: !0
        }, (W.timestamp || "").padEnd(I)), "  "), RG.createElement(C, null, r5(W.text, V)))
    }), Z && RG.createElement(C, {
        dimColor: !0,
        italic: !0
    }, r5(Z, Q))))
}
