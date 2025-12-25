function vZ2({
    filePath: A,
    content: Q,
    structuredPatch: B,
    type: G
}, Z, {
    style: Y,
    verbose: J
}) {
    if (!J && A.startsWith(Hw())) return X6.createElement(k0, null, X6.createElement(C, {
        dimColor: !0
    }, "/plan to preview"));
    switch (G) {
        case "create": {
            if (Y === "condensed" && !J) {
                let X = Q.split(RZ2).length;
                return X6.createElement(C, null, "Wrote ", X6.createElement(C, {
                    bold: !0
                }, X), " lines to", " ", X6.createElement(C, {
                    bold: !0
                }, _Z2(t1(), A)))
            }
            return X6.createElement(rJ5, {
                filePath: A,
                content: Q,
                verbose: J
            })
        }
        case "update":
            return X6.createElement(H71, {
                filePath: A,
                structuredPatch: B,
                firstLine: Q.split(`
`)[0] ?? null,
                verbose: J
            })
    }
}
