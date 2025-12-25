function lK1({
    output: A,
    fullOutput: Q,
    elapsedTimeSeconds: B,
    totalLines: G,
    verbose: Z
}) {
    let Y = wX(Q.trim()),
        X = wX(A.trim()).split(`
`).filter((V) => V),
        I = Z ? Y : X.slice(-5).join(`
`),
        W = Z ? 0 : G ? Math.max(0, G - 5) : 0,
        K = B !== void 0 ? `(${SH(B*1000)})` : void 0;
    if (!X.length) return hb.default.createElement(k0, null, hb.default.createElement(C, {
        dimColor: !0
    }, "Running… ", K));
    return hb.default.createElement(k0, null, hb.default.createElement(T, {
        flexDirection: "column"
    }, hb.default.createElement(T, {
        height: Z ? void 0 : Math.min(5, X.length),
        flexDirection: "column",
        overflow: "hidden"
    }, hb.default.createElement(C, {
        dimColor: !0
    }, I)), hb.default.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, !Z && W > 0 && hb.default.createElement(C, {
        dimColor: !0
    }, W > 0 && `+${W} more line${W===1?"":"s"}`), K && hb.default.createElement(C, {
        dimColor: !0
    }, K))))
}
