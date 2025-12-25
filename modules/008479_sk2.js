function sk2(A) {
    let Q = (X) => {
            return PV.inputSchema.parse(X)
        },
        B = Q(A.toolUseConfirm.input),
        {
            file_path: G,
            content: Z
        } = B,
        Y = c9A.useMemo(() => jA().existsSync(G), [G]),
        J = Y ? "overwrite" : "create";
    return c9A.default.createElement(vr, {
        toolUseConfirm: A.toolUseConfirm,
        toolUseContext: A.toolUseContext,
        onDone: A.onDone,
        onReject: A.onReject,
        title: Y ? "Overwrite file" : "Create file",
        subtitle: Id5(t1(), G),
        question: c9A.default.createElement(C, null, "Do you want to ", J, " ", c9A.default.createElement(C, {
            bold: !0
        }, Xd5(G)), "?"),
        content: c9A.default.createElement(ok2, {
            file_path: G,
            content: Z
        }),
        path: G,
        completionType: "write_file_single",
        languageName: fHA(G),
        parseInput: Q,
        ideDiffSupport: Wd5
    })
}
