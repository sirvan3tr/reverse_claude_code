function po2({
    imageId: A,
    addMargin: Q
}) {
    let B = A ? `[Image #${A}]` : "[Image]",
        G = A ? zK1(A) : null,
        Z = G && Vv() ? MS.createElement(X9, {
            url: PA7(G).href
        }, MS.createElement(C, {
            underline: !0
        }, B)) : MS.createElement(C, null, B);
    if (Q) return MS.createElement(T, {
        marginTop: 1
    }, Z);
    return MS.createElement(k0, null, Z)
}
