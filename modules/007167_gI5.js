function gI5({
    orientation: A = "horizontal",
    title: Q,
    width: B = "auto",
    padding: G = 0,
    titlePadding: Z = 1,
    titleColor: Y = "text",
    titleDimColor: J = !0,
    dividerChar: X,
    dividerColor: I,
    dividerDimColor: W = !0,
    boxProps: K
}) {
    let V = A === "vertical",
        D = mm.default.createElement(hI5, {
            orientation: A,
            dividerChar: X || (V ? "│" : "─"),
            dividerColor: I,
            dividerDimColor: W,
            boxProps: K
        });
    if (V) return D;
    if (!Q) return mm.default.createElement(T, {
        paddingLeft: G,
        paddingRight: G
    }, D);
    return mm.default.createElement(T, {
        width: B,
        paddingLeft: G,
        paddingRight: G,
        gap: Z
    }, D, mm.default.createElement(T, null, mm.default.createElement(C, {
        color: Y,
        dimColor: J
    }, mm.default.createElement(_3, null, Q))), D)
}
