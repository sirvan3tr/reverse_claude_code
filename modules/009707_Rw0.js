var Rw0 = O(() => {
    guA();
    tY();
    ckA();
    je2();
    U07 = l(JA(), 1), w07 = ["Goodbye!", "See ya!", "Bye!", "Catch you later!"];
    N07 = {
        type: "local-jsx",
        name: "exit",
        aliases: ["quit"],
        description: "Exit the REPL",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A) {
            return A(q07()), await j8(0, "prompt_input_exit"), null
        },
        userFacingName() {
            return "exit"
        }
    }, GV1 = N07
});

