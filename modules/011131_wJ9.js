var wJ9 = O(() => {
    zJ9();
    Rz();
    N0();
    VO0 = l(JA(), 1), FG7 = {
        type: "local-jsx",
        name: "hooks",
        description: "Manage hook configurations for tool events",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q) {
            n("tengu_hooks_command", {});
            let G = (await Q.getAppState()).toolPermissionContext,
                Z = Mz(G).map((Y) => Y.name);
            return VO0.createElement(EJ9, {
                toolNames: Z,
                onExit: A
            })
        },
        userFacingName() {
            return "hooks"
        }
    }, UJ9 = FG7
});
