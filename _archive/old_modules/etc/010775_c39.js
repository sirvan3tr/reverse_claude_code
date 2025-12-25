var c39 = O(() => {
    CN0();
    d39 = l(JA(), 1), T47 = {
        name: "doctor",
        description: "Diagnose and verify your Claude Code installation and settings",
        isEnabled: () => !process.env.DISABLE_DOCTOR_COMMAND,
        isHidden: !1,
        userFacingName() {
            return "doctor"
        },
        type: "local-jsx",
        call(A, Q, B) {
            return new Promise((G) => G(d39.default.createElement(FH1, {
                onDone: A
            })))
        }
    }, p39 = T47
});
