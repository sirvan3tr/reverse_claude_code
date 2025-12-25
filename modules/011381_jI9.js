var jI9 = O(() => {
    uK1();
    w2();
    J9();
    RI9();
    bA();
    N0();
    m6();
    V2();
    eH1();
    vS = l(JA(), 1);
    _I9 = {
        type: "local-jsx",
        name: "model",
        userFacingName() {
            return "model"
        },
        description: "Set the AI model for Claude Code",
        isEnabled: () => !0,
        isHidden: !1,
        argumentHint: "[model]",
        async call(A, Q, B) {
            if (B = B?.trim() || "", UFA.includes(B)) return n("tengu_model_command_inline_help", {
                args: B
            }), vS.createElement(LZ7, {
                onDone: A
            });
            if ($FA.includes(B)) {
                A("Run /model to open the model selection menu, or /model [modelName] to set the model.", {
                    display: "system"
                });
                return
            }
            if (B) return n("tengu_model_command_inline", {
                args: B
            }), vS.createElement(wZ7, {
                args: B,
                onDone: A
            });
            return vS.createElement(UZ7, {
                onDone: A
            })
        }
    }
});

