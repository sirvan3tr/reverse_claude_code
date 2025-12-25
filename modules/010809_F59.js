var F59 = O(() => {
    H59();
    _N0 = l(JA(), 1), c47 = {
        type: "local-jsx",
        name: "help",
        description: "Show help and available commands",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, {
            options: {
                commands: Q
            }
        }) {
            return _N0.createElement(V59, {
                commands: Q,
                onClose: A
            })
        },
        userFacingName() {
            return "help"
        }
    }, D59 = c47
});

