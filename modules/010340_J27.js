function J27({
    operation: A,
    resultCount: Q,
    fileCount: B,
    content: G,
    verbose: Z
}) {
    let Y = Y27[A] || {
            singular: "result",
            plural: "results"
        },
        J = Q === 1 ? Y.singular : Y.plural,
        X = A === "hover" && Q > 0 && Y.special ? bW.default.createElement(C, null, "Hover info ", Y.special) : bW.default.createElement(C, null, "Found ", bW.default.createElement(C, {
            bold: !0
        }, Q, " "), J),
        I = B > 1 ? bW.default.createElement(C, null, " ", "across ", bW.default.createElement(C, {
            bold: !0
        }, B, " "), "files") : null;
    if (Z) return bW.default.createElement(T, {
        flexDirection: "column"
    }, bW.default.createElement(T, {
        flexDirection: "row"
    }, bW.default.createElement(C, null, "  ⎿  ", X, I)), bW.default.createElement(T, {
        marginLeft: 5
    }, bW.default.createElement(C, null, G)));
    return bW.default.createElement(k0, {
        height: 1
    }, bW.default.createElement(C, null, X, I, " ", Q > 0 && bW.default.createElement(nT, null)))
}

