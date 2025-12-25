function HJ0(A, Q) {
    return D_A("file.txt", "file.txt", A, Q, void 0, void 0, {
        context: 8
    }).hunks.map((G) => ({
        startLine: G.oldStart,
        content: G.lines.filter((Z) => !Z.startsWith("-") && !Z.startsWith("\\")).map((Z) => Z.slice(1)).join(`
`)
    })).map(Wa).join(`
...
`)
}

