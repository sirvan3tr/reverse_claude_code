function Ei2({
    param: A,
    message: Q,
    messages: B,
    progressMessagesForMessage: G,
    style: Z,
    tools: Y,
    verbose: J,
    width: X
}) {
    let I = Di2(A.tool_use_id, Y, B);
    if (!I) return null;
    if (A.content === vHA) return Pd.createElement(tl2, null);
    if (A.content === b9A || A.content === X_) return Pd.createElement(Zi2, {
        input: I.toolUse.input,
        progressMessagesForMessage: G,
        tool: I.tool,
        tools: Y,
        messages: B,
        style: Z,
        verbose: J
    });
    if (A.is_error) return Pd.createElement(Bi2, {
        progressMessagesForMessage: G,
        tool: I.tool,
        tools: Y,
        param: A,
        verbose: J
    });
    return Pd.createElement(Ki2, {
        message: Q,
        messages: B,
        toolUseID: I.toolUse.id,
        progressMessagesForMessage: G,
        style: Z,
        tool: I.tool,
        tools: Y,
        verbose: J,
        width: X
    })
}
