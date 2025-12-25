function gg2(A) {
    let Q = (I) => {
            let W = Wb.inputSchema.safeParse(I);
            if (!W.success) return t(Error(`Failed to parse notebook edit input: ${W.error.message}`)), {
                notebook_path: "",
                new_source: "",
                cell_id: ""
            };
            return W.data
        },
        B = Q(A.toolUseConfirm.input),
        {
            notebook_path: G,
            edit_mode: Z,
            cell_type: Y
        } = B,
        J = Y === "markdown" ? "markdown" : "python",
        X = Z === "insert" ? "insert this cell into" : Z === "delete" ? "delete this cell from" : "make this edit to";
    return MvA.default.createElement(vr, {
        toolUseConfirm: A.toolUseConfirm,
        toolUseContext: A.toolUseContext,
        onDone: A.onDone,
        onReject: A.onReject,
        title: "Edit notebook",
        question: MvA.default.createElement(C, null, "Do you want to ", X, " ", MvA.default.createElement(C, {
            bold: !0
        }, Mi5(G)), "?"),
        content: MvA.default.createElement(fg2, {
            notebook_path: B.notebook_path,
            cell_id: B.cell_id,
            new_source: B.new_source,
            cell_type: B.cell_type,
            edit_mode: B.edit_mode,
            verbose: A.verbose,
            width: A.verbose ? 120 : 80
        }),
        path: G,
        completionType: "tool_use_single",
        languageName: J,
        parseInput: Q
    })
}
