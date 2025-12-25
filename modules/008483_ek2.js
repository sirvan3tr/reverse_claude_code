function ek2({
    toolUseConfirm: A,
    onDone: Q,
    onReject: B,
    verbose: G,
    toolUseContext: Z
}) {
    let [Y] = A2(), J = Kd5(A), X = A.tool.userFacingName(A.input), I = A.tool.isReadOnly(A.input), K = `${I?"Read":"Edit"} file`, V = (D) => D;
    if (!J) return GvA.default.createElement(mX1, {
        toolUseConfirm: A,
        toolUseContext: Z,
        onDone: Q,
        onReject: B,
        verbose: G
    });
    let H = GvA.default.createElement(T, {
        flexDirection: "column",
        paddingX: 2,
        paddingY: 1
    }, GvA.default.createElement(C, null, X, "(", A.tool.renderToolUseMessage(A.input, {
        theme: Y,
        verbose: G
    }), ")"));
    return GvA.default.createElement(vr, {
        toolUseConfirm: A,
        toolUseContext: Z,
        onDone: Q,
        onReject: B,
        title: K,
        content: H,
        path: J,
        parseInput: V,
        operationType: I ? "read" : "write",
        completionType: "tool_use_single",
        languageName: "none"
    })
}
