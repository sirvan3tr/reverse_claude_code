function ov2(A) {
    let Q = (X) => {
            return qz.inputSchema.parse(X)
        },
        B = Q(A.toolUseConfirm.input),
        {
            file_path: G,
            old_string: Z,
            new_string: Y,
            replace_all: J
        } = B;
    return ayA.default.createElement(vr, {
        toolUseConfirm: A.toolUseConfirm,
        toolUseContext: A.toolUseContext,
        onDone: A.onDone,
        onReject: A.onReject,
        title: "Edit file",
        subtitle: xu5(t1(), G),
        question: ayA.default.createElement(C, null, "Do you want to make this edit to", " ", ayA.default.createElement(C, {
            bold: !0
        }, Su5(G)), "?"),
        content: ayA.default.createElement(bv2, {
            file_path: G,
            edits: [{
                old_string: Z,
                new_string: Y,
                replace_all: J || !1
            }]
        }),
        path: G,
        completionType: "str_replace_single",
        languageName: fHA(G),
        parseInput: Q,
        ideDiffSupport: yu5
    })
}
