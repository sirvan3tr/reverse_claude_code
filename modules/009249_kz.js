var kz, Xo2 = () => ({
    type: "local-jsx",
    name: "login",
    description: LsQ() ? "Switch Anthropic accounts" : "Sign in with your Anthropic account",
    isEnabled: () => !process.env.DISABLE_LOGIN_COMMAND,
    isHidden: !1,
    async call(A, Q) {
        return kz.createElement(HkA, {
            onDone: async (B) => {
                if (Q.onChangeAPIKey(), B) _EA(), E1A(), Jo2(wA7()), EM2();
                A(B ? "Login successful" : "Login interrupted")
            }
        })
    },
    userFacingName() {
        return "login"
    }
});
