function bv2({
    file_path: A,
    edits: Q
}) {
    let {
        columns: B
    } = KB(), G = _X1.useMemo(() => jA().existsSync(A) ? WF(A) : "", [A]), Z = _X1.useMemo(() => Q.map((X) => {
        let I = m2A(G, X.old_string) || X.old_string;
        return {
            ...X,
            old_string: I
        }
    }), [G, Q]), Y = _X1.useMemo(() => oN({
        filePath: A,
        fileContents: G,
        edits: Z
    }), [A, G, Z]), J = G.split(`
`)[0] ?? null;
    return Ud.createElement(T, {
        flexDirection: "column"
    }, Ud.createElement(T, {
        borderDimColor: !0,
        borderColor: "subtle",
        borderStyle: "dashed",
        flexDirection: "column",
        borderLeft: !1,
        borderRight: !1
    }, YL(Y.map((X) => Ud.createElement(JL, {
        key: X.newStart,
        patch: X,
        dim: !1,
        filePath: A,
        firstLine: J,
        width: B
    })), (X) => Ud.createElement(C, {
        dimColor: !0,
        key: `ellipsis-${X}`
    }, "..."))))
}
