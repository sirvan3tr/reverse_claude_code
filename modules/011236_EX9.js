var EX9 = O(() => {
    DX9();
    Rz();
    RO0 = l(JA(), 1), wG7 = {
        type: "local-jsx",
        name: "agents",
        description: "Manage agent configurations",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q) {
            let G = (await Q.getAppState()).toolPermissionContext,
                Z = Mz(G);
            return RO0.createElement(HX9, {
                tools: Z,
                onExit: A
            })
        },
        userFacingName() {
            return "agents"
        }
    }, FX9 = wG7
});
