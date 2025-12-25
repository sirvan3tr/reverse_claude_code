var $Y9 = O(() => {
    WH1();
    GO0 = l(JA(), 1), CY9 = {
        type: "local-jsx",
        name: "usage",
        description: "Show plan usage limits",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q) {
            return GO0.createElement(tDA, {
                onClose: A,
                context: Q,
                defaultTab: "Usage"
            })
        },
        userFacingName() {
            return "usage"
        }
    }
});

