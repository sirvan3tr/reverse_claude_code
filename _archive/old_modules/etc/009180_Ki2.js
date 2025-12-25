function Ki2({
    message: A,
    messages: Q,
    toolUseID: B,
    progressMessagesForMessage: G,
    style: Z,
    tool: Y,
    tools: J,
    verbose: X,
    width: I
}) {
    let [W] = A2(), K = Wi2.useContext(nU);
    if (!A.toolUseResult || !Y) return null;
    let V = Y.renderToolResultMessage(A.toolUseResult, pi(G), {
        style: Z,
        theme: W,
        tools: J,
        verbose: X
    });
    if (V === null) return null;
    return OS.createElement(T, {
        flexDirection: "column"
    }, OS.createElement(T, {
        flexDirection: "row",
        width: I
    }, V, !K && OS.createElement(C, null, Ji2)), OS.createElement(W4A, null, OS.createElement(AK1, {
        hookEvent: "PostToolUse",
        messages: Q,
        toolUseID: B,
        verbose: X
    })))
}
