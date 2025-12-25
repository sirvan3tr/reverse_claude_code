function oN({
    filePath: A,
    fileContents: Q,
    edits: B,
    ignoreWhitespace: G = !1
}) {
    let Z = E_A(XIA(Q));
    return D_A(A, A, Z, B.reduce((Y, J) => {
        let {
            old_string: X,
            new_string: I
        } = J, W = "replace_all" in J ? J.replace_all : !1, K = E_A(XIA(X)), V = E_A(XIA(I));
        if (W) return Y.replaceAll(K, () => V);
        else return Y.replace(K, () => V)
    }, Z), void 0, void 0, {
        context: RdB,
        ignoreWhitespace: G
    }).hunks.map((Y) => ({
        ...Y,
        lines: Y.lines.map(TdB)
    }))
}
