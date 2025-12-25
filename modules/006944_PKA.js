function PKA({
    file_path: A,
    operation: Q,
    patch: B,
    firstLine: G,
    content: Z,
    style: Y,
    verbose: J
}) {
    let {
        columns: X
    } = KB(), I = AG.createElement(T, {
        flexDirection: "row"
    }, AG.createElement(C, {
        color: "subtle"
    }, "User rejected ", Q, " to "), AG.createElement(C, {
        bold: !0,
        color: "subtle"
    }, J ? A : nJ5(t1(), A)));
    if (Y === "condensed" && !J) return AG.createElement(k0, null, I);
    if (Q === "write" && Z !== void 0) {
        let W = Z.split(`
`),
            V = W.length - OZ2,
            H = J ? Z : W.slice(0, OZ2).join(`
`);
        return AG.createElement(k0, null, AG.createElement(T, {
            flexDirection: "column"
        }, I, AG.createElement(gw, {
            code: H || "(No content)",
            filePath: A,
            width: X - 12,
            dim: !0
        }), !J && V > 0 && AG.createElement(C, {
            dimColor: !0
        }, "… +", V, " lines")))
    }
    if (!B || B.length === 0) return AG.createElement(k0, null, I);
    return AG.createElement(k0, null, AG.createElement(T, {
        flexDirection: "column"
    }, I, YL(B.map((W) => AG.createElement(T, {
        flexDirection: "column",
        key: W.newStart
    }, AG.createElement(JL, {
        patch: W,
        dim: !0,
        width: X - 12,
        filePath: A,
        firstLine: G
    }))), (W) => AG.createElement(T, {
        key: `ellipsis-${W}`
    }, AG.createElement(C, {
        dimColor: !0
    }, "...")))))
}
