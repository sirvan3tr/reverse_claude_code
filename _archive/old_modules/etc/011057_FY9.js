var FY9 = O(() => {
    Po();
    o0();
    bA();
    ObA();
    gxA();
    SS = l(JA(), 1);
    h77 = {
        type: "local-jsx",
        name: "todos",
        description: "List current todo items",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, {
            options: {
                isNonInteractiveSession: Q
            }
        }) {
            if (Q) {
                let B = await eDA(SS.default.createElement(HY9, null));
                return A(B), null
            }
            return SS.default.createElement(AFA, {
                onComplete: A
            }, SS.default.createElement(HY9, null))
        },
        userFacingName() {
            return "todos"
        }
    }, DY9 = h77
});
