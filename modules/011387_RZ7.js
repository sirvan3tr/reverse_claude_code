function RZ7({
    onDone: A
}) {
    let B = U$().outputStyle ?? qD;
    x1((Y, J) => {
        if (J.escape) {
            n("tengu_output_style_command_menu", {
                action: "cancel"
            }), A(`Kept output style as ${V1.bold(B)}`, {
                display: "system"
            });
            return
        }
    });

    function G(Y) {
        n("tengu_output_style_command_menu", {
            action: Y,
            from_style: B,
            to_style: Y
        }), nB("localSettings", {
            outputStyle: Y
        }), A(`Set output style to ${V1.bold(Y)}`)
    }

    function Z() {
        A(`Kept output style as ${V1.bold(B)}`, {
            display: "system"
        })
    }
    return rd.createElement(XH1, {
        initialStyle: B,
        onComplete: G,
        onCancel: Z,
        isStandaloneCommand: !0
    })
}

