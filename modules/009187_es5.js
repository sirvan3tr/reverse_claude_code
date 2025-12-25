function es5(A, Q, B, G, Z, {
    verbose: Y,
    inProgressToolCallCount: J
}, X) {
    let I = Z.filter((W) => W.data.type !== "hook_progress");
    try {
        let W = A.renderToolUseProgressMessage(I, {
            tools: Q,
            verbose: Y,
            terminalSize: X,
            inProgressToolCallCount: J ?? 1
        });
        return rF.default.createElement(rF.default.Fragment, null, rF.default.createElement(W4A, null, rF.default.createElement(AK1, {
            hookEvent: "PreToolUse",
            messages: B,
            toolUseID: G,
            verbose: Y
        })), W)
    } catch (W) {
        return t(Error(`Error rendering tool use progress message for ${A.name}: ${W}`)), null
    }
}

