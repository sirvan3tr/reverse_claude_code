var JY9 = O(() => {
    ZY9();
    AO0 = l(JA(), 1), k77 = {
        type: "local-jsx",
        name: "skills",
        description: "List available skills",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q) {
            return AO0.createElement(GY9, {
                onExit: A,
                commands: Q.options.commands
            })
        },
        userFacingName() {
            return "skills"
        }
    }, YY9 = k77
});
