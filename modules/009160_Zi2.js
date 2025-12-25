function Zi2({
    input: A,
    progressMessagesForMessage: Q,
    style: B,
    tool: G,
    tools: Z,
    messages: Y,
    verbose: J
}) {
    let {
        columns: X
    } = KB(), [I] = A2();
    if (!G) return WkA.createElement(t5, null);
    let W = G.inputSchema.safeParse(A);
    if (!W.success) return WkA.createElement(t5, null);
    return G.renderToolUseRejectedMessage(W.data, {
        columns: X,
        messages: Y,
        tools: Z,
        verbose: J,
        progressMessagesForMessage: pi(Q),
        style: B,
        theme: I
    })
}
