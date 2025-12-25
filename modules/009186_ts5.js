function ts5(A, Q, {
    theme: B,
    verbose: G,
    commands: Z
}) {
    try {
        let Y = A.inputSchema.safeParse(Q);
        if (!Y.success) return "";
        return A.renderToolUseMessage(Y.data, {
            theme: B,
            verbose: G,
            commands: Z
        })
    } catch (Y) {
        return t(Error(`Error rendering tool use message for ${A.name}: ${Y}`)), ""
    }
}

