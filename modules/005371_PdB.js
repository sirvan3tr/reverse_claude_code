function PdB({
    filePath: A,
    oldContent: Q,
    newContent: B,
    ignoreWhitespace: G = !1,
    singleHunk: Z = !1
}) {
    return D_A(A, A, E_A(Q), E_A(B), void 0, void 0, {
        ignoreWhitespace: G,
        context: Z ? 1e5 : RdB
    }).hunks.map((Y) => ({
        ...Y,
        lines: Y.lines.map(TdB)
    }))
}

