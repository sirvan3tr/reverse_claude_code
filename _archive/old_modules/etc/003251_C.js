function C({
    color: A,
    backgroundColor: Q,
    dimColor: B = !1,
    bold: G = !1,
    italic: Z = !1,
    underline: Y = !1,
    strikethrough: J = !1,
    inverse: X = !1,
    wrap: I = "wrap",
    children: W
}) {
    let [K] = A2(), V = BT(K), H = B ? V.inactive : Lt8(A, V), D = Q ? V[Q] : void 0;
    return qWB.default.createElement(iU, {
        color: H,
        backgroundColor: D,
        bold: G,
        italic: Z,
        underline: Y,
        strikethrough: J,
        inverse: X,
        wrap: I
    }, W)
}
