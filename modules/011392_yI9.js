var yI9 = O(() => {
    XN0();
    bA();
    N0();
    m6();
    DB();
    zo();
    yb();
    K2();
    eH1();
    rd = l(JA(), 1);
    xI9 = {
        type: "local-jsx",
        name: "output-style",
        userFacingName() {
            return "output-style"
        },
        description: "Set the output style directly or from a selection menu",
        isEnabled: () => !0,
        isHidden: !1,
        argumentHint: "[style]",
        async call(A, Q, B) {
            if (B = B?.trim() || "", UFA.includes(B)) return n("tengu_output_style_command_inline_help", {
                args: B
            }), rd.createElement(TZ7, {
                onDone: A
            });
            if ($FA.includes(B)) {
                A("Run /output-style to open the output style selection menu, or /output-style [styleName] to set the output style.", {
                    display: "system"
                });
                return
            }
            if (B) return n("tengu_output_style_command_inline", {
                args: B
            }), rd.createElement(jZ7, {
                args: B,
                onDone: A
            });
            return rd.createElement(RZ7, {
                onDone: A
            })
        }
    }
});
