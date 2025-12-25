function rJ5({
    filePath: A,
    content: Q,
    verbose: B
}) {
    let {
        columns: G
    } = KB(), Z = Q || "(No content)", Y = Q.split(RZ2).length, J = Y - MZ2;
    return X6.createElement(k0, null, X6.createElement(T, {
        flexDirection: "column"
    }, X6.createElement(C, null, "Wrote ", X6.createElement(C, {
        bold: !0
    }, Y), " lines to", " ", X6.createElement(C, {
        bold: !0
    }, B ? A : _Z2(t1(), A))), X6.createElement(T, {
        flexDirection: "column"
    }, X6.createElement(gw, {
        code: B ? Z : Z.split(`
`).slice(0, MZ2).filter((X) => X.trim() !== "").join(`
`),
        filePath: A,
        width: G - 12
    })), !B && J > 0 && X6.createElement(C, {
        dimColor: !0
    }, "… +", J, " ", J === 1 ? "line" : "lines", " ", Y > 0 && X6.createElement(nT, null))))
}

