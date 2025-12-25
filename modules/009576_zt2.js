function zt2({
    imageId: A,
    backgroundColor: Q,
    isSelected: B = !1
}) {
    let G = zK1(A),
        Z = `[Image #${A}]`;
    if (G && Vv()) {
        let Y = l17(G).href;
        return fb.createElement(X9, {
            url: Y,
            fallback: fb.createElement(C, {
                backgroundColor: Q,
                inverse: B
            }, Z)
        }, fb.createElement(C, {
            underline: !0,
            backgroundColor: Q,
            inverse: B,
            bold: B
        }, Z))
    }
    return fb.createElement(C, {
        backgroundColor: Q,
        inverse: B
    }, Z)
}
