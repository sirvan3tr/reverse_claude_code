function Bi2({
    progressMessagesForMessage: A,
    tool: Q,
    tools: B,
    param: G,
    verbose: Z
}) {
    if (typeof G.content === "string" && G.content.includes(X_)) return LS.createElement(k0, {
        height: 1
    }, LS.createElement(tv, null));
    if (typeof G.content === "string" && G.content.startsWith(l$0)) {
        let Y = G.content.substring(l$0.length);
        return LS.createElement(TI1, {
            plan: Y
        })
    }
    if (typeof G.content === "string" && G.content.startsWith(IkA)) {
        let Y = G.content.substring(IkA.length);
        return LS.createElement(Ai2, {
            feedback: Y
        })
    }
    if (!Q) return LS.createElement(o3, {
        result: G.content,
        verbose: Z
    });
    return Q.renderToolUseErrorMessage(G.content, {
        progressMessagesForMessage: pi(A),
        tools: B,
        verbose: Z
    })
}
