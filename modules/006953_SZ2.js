function SZ2({
    file_path: A,
    content: Q
}, {
    style: B,
    verbose: G
}) {
    try {
        let Z = jA(),
            Y = aJ5(A) ? A : oJ5(t1(), A);
        if (!Z.existsSync(Y)) return X6.createElement(PKA, {
            file_path: A,
            operation: "write",
            content: Q,
            firstLine: Q.split(`
`)[0] ?? null,
            verbose: G
        });
        let X = wE(Y),
            I = Z.readFileSync(Y, {
                encoding: X
            }),
            W = oN({
                filePath: A,
                fileContents: I,
                edits: [{
                    old_string: I,
                    new_string: Q,
                    replace_all: !1
                }]
            }),
            K = Q.split(`
`)[0] ?? null;
        return X6.createElement(PKA, {
            file_path: A,
            operation: "update",
            patch: W,
            firstLine: K,
            style: B,
            verbose: G
        })
    } catch (Z) {
        return t(Z), X6.createElement(k0, null, X6.createElement(C, null, "(No changes)"))
    }
}

