function ok2({
    file_path: A,
    content: Q
}) {
    let {
        columns: B
    } = KB(), G = pX1.useMemo(() => jA().existsSync(A), [A]), Z = pX1.useMemo(() => {
        if (!G) return "";
        let I = wE(A);
        return jA().readFileSync(A, {
            encoding: I
        })
    }, [A, G]), Y = pX1.useMemo(() => {
        if (!G) return null;
        return oN({
            filePath: A,
            fileContents: Z,
            edits: [{
                old_string: Z,
                new_string: Q,
                replace_all: !1
            }]
        })
    }, [G, A, Z, Q]), J = Q.split(`
`)[0] ?? null, X = 1;
    return zS.createElement(T, {
        flexDirection: "column"
    }, zS.createElement(T, {
        borderDimColor: !0,
        borderColor: "subtle",
        borderStyle: "dashed",
        flexDirection: "column",
        borderLeft: !1,
        borderRight: !1,
        paddingX: 1
    }, Y ? YL(Y.map((I) => zS.createElement(JL, {
        key: I.newStart,
        patch: I,
        dim: !1,
        filePath: A,
        firstLine: J,
        width: B - 2
    })), (I) => zS.createElement(C, {
        dimColor: !0,
        key: `ellipsis-${I}`
    }, "...")) : zS.createElement(gw, {
        code: Q || "(No content)",
        filePath: A
    })))
}
