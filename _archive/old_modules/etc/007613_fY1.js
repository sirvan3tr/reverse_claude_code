var fY1 = O(() => {
    FQ();
    vu();
    Q0A();
    bA();
    V2();
    GcA();
    pj();
    F8();
    Xg();
    tY();
    sKA();
    DV0();
    rVA();
    wY();
    OV0 = l(JA(), 1);
    CM2 = {
        type: "local-jsx",
        name: "logout",
        description: "Sign out from your Anthropic account",
        isEnabled: () => !process.env.DISABLE_LOGOUT_COMMAND,
        isHidden: !1,
        async call() {
            if (!oE()) await $I();
            await MV0({
                clearOnboarding: !0
            });
            let A = OV0.createElement(C, null, "Successfully logged out from your Anthropic account.");
            return setTimeout(() => {
                c6(0, "logout")
            }, 200), A
        },
        userFacingName() {
            return "logout"
        }
    }
});
