var KY9 = O(() => {
    Bw0();
    BO0 = l(JA(), 1), f77 = {
        type: "local-jsx",
        name: "tasks",
        aliases: ["bashes"],
        description: "List and manage background tasks",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q) {
            return BO0.createElement(hK1, {
                toolUseContext: Q,
                onDone: A
            })
        },
        userFacingName() {
            return "tasks"
        }
    }, WY9 = f77
});
