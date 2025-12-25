var m89 = O(() => {
    IS();
    zz();
    vu();
    Q0A();
    o0();
    Sb();
    C8();
    c2A();
    VL();
    KZ();
    W47 = {
        type: "local",
        name: "clear",
        description: "Clear conversation history and free up context",
        aliases: ["reset", "new"],
        isEnabled: () => !0,
        isHidden: !1,
        supportsNonInteractive: !1,
        async call(A, Q) {
            return v9("clear"), await I47(Q), {
                type: "text",
                value: ""
            }
        },
        userFacingName() {
            return "clear"
        }
    }, u89 = W47
});
