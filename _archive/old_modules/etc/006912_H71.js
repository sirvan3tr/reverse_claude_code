function H71({
    filePath: A,
    structuredPatch: Q,
    firstLine: B,
    style: G,
    verbose: Z
}) {
    let {
        columns: Y
    } = KB(), J = Q.reduce((W, K) => W + K.lines.filter((V) => V.startsWith("+")).length, 0), X = Q.reduce((W, K) => W + K.lines.filter((V) => V.startsWith("-")).length, 0), I = LG.createElement(C, null, J > 0 ? LG.createElement(LG.Fragment, null, "Added ", LG.createElement(C, {
        bold: !0
    }, J), " ", J > 1 ? "lines" : "line") : null, J > 0 && X > 0 ? ", " : null, X > 0 ? LG.createElement(LG.Fragment, null, J === 0 ? "R" : "r", "emoved ", LG.createElement(C, {
        bold: !0
    }, X), " ", X > 1 ? "lines" : "line") : null);
    if (G === "condensed" && !Z) return I;
    return LG.createElement(k0, null, LG.createElement(T, {
        flexDirection: "column"
    }, LG.createElement(C, null, I), YL(Q.map((W) => LG.createElement(T, {
        flexDirection: "column",
        key: W.newStart
    }, LG.createElement(JL, {
        patch: W,
        dim: !1,
        width: Y - 12,
        filePath: A,
        firstLine: B
    }))), (W) => LG.createElement(T, {
        key: `ellipsis-${W}`
    }, LG.createElement(C, {
        dimColor: !0
    }, "...")))))
}
