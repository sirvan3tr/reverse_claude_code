var dI9 = O(() => {
    bA();
    X3();
    N0();
    V2();
    dO0();
    DkA();
    F8();
    FQ();
    yk();
    sd = l(JA(), 1), mI9 = {
        type: "local-jsx",
        name: "rate-limit-options",
        userFacingName() {
            return "rate-limit-options"
        },
        description: "Show options when rate limit is reached",
        isEnabled: () => {
            if (!zB()) return !1;
            if (bP()) return !0;
            let A = O6();
            return A === "pro" || A === "max"
        },
        isHidden: !0,
        async call(A, Q) {
            return sd.default.createElement(vZ7, {
                onDone: A,
                context: Q
            })
        }
    }
});
