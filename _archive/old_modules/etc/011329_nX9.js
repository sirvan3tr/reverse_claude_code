var nX9 = O(() => {
    lX9();
    bO0 = l(JA(), 1), lG7 = {
        type: "local-jsx",
        name: "plugin",
        aliases: ["plugins", "marketplace"],
        description: "Manage Claude Code plugins",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q, B) {
            return bO0.createElement(cX9, {
                onComplete: A,
                args: B
            })
        },
        userFacingName() {
            return "plugin"
        }
    }, iX9 = lG7
});
