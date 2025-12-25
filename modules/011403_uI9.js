var uI9 = O(() => {
    hI9();
    V2();
    uO0 = l(JA(), 1), gI9 = {
        type: "local-jsx",
        name: "remote-env",
        userFacingName() {
            return "remote-env"
        },
        description: "Configure the default remote environment for teleport sessions",
        isEnabled: () => !0,
        get isHidden() {
            return !zB()
        },
        async call(A) {
            return uO0.createElement(bI9, {
                onDone: A
            })
        }
    }
});
