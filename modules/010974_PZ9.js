var PZ9 = O(() => {
    C8();
    o0();
    X77 = {
        type: "local",
        name: "rename",
        description: "Rename the current conversation",
        isEnabled: () => !0,
        isHidden: !1,
        supportsNonInteractive: !1,
        argumentHint: "<name>",
        async call(A) {
            if (!A || A.trim() === "") return {
                type: "text",
                value: "Please provide a name for the session. Usage: /rename <name>"
            };
            let Q = h0(),
                B = VP();
            return await r81(Q, A.trim(), B), {
                type: "text",
                value: `Session renamed to: ${A.trim()}`
            }
        },
        userFacingName() {
            return "rename"
        }
    }, TZ9 = X77
});

