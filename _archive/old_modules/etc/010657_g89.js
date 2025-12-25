var g89 = O(() => {
    GN0();
    AB();
    ZN0 = l(JA(), 1);
    X47 = {
        aliases: ["bug"],
        type: "local-jsx",
        name: "feedback",
        description: "Submit feedback about Claude Code",
        argumentHint: "[report]",
        isEnabled: () => !(F0(process.env.CLAUDE_CODE_USE_BEDROCK) || F0(process.env.CLAUDE_CODE_USE_VERTEX) || F0(process.env.CLAUDE_CODE_USE_FOUNDRY) || process.env.DISABLE_FEEDBACK_COMMAND || process.env.DISABLE_BUG_COMMAND || process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC),
        isHidden: !1,
        async call(A, {
            abortController: Q,
            messages: B
        }, G) {
            let Z = G || "";
            return J47(A, Q.signal, B, Z)
        },
        userFacingName() {
            return "feedback"
        }
    }, h89 = X47
});
