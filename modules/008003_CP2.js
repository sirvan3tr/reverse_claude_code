function CP2({
    file_path: A,
    old_string: Q,
    new_string: B,
    replace_all: G = !1
}, Z) {
    let {
        style: Y,
        verbose: J
    } = Z;
    if (Q === "") return KJ.createElement(PKA, {
        file_path: A,
        operation: "write",
        content: B,
        firstLine: B.split(`
`)[0] ?? null,
        verbose: J
    });
    try {
        let I = jA().existsSync(A) ? jA().readFileSync(A, {
                encoding: "utf8"
            }) : "",
            W = m2A(I, Q) || Q,
            {
                patch: K
            } = GG1({
                filePath: A,
                fileContents: I,
                oldString: W,
                newString: B,
                replaceAll: G
            });
        return KJ.createElement(PKA, {
            file_path: A,
            operation: "update",
            patch: K,
            firstLine: I.split(`
`)[0] ?? null,
            style: Y,
            verbose: J
        })
    } catch (I) {
        return t(I), KJ.createElement(k0, {
            height: 1
        }, KJ.createElement(C, null, "(No changes)"))
    }
}

