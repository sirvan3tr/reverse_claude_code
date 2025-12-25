function UZ7({
    onDone: A
}) {
    let [{
        mainLoopModel: Q,
        mainLoopModelForSession: B
    }, G] = LQ();
    x1((Y, J) => {
        if (J.escape) {
            n("tengu_model_command_menu", {
                action: "cancel"
            });
            let X = Q ?? Xi().label;
            A(`Kept model as ${V1.bold(X)}`, {
                display: "system"
            });
            return
        }
    });

    function Z(Y) {
        n("tengu_model_command_menu", {
            action: Y,
            from_model: Q,
            to_model: Y
        }), G((J) => ({
            ...J,
            mainLoopModel: Y,
            mainLoopModelForSession: null
        })), A(`Set model to ${V1.bold(ly(Y))}`)
    }
    return vS.createElement(jDA, {
        initial: Q,
        sessionModel: B,
        onSelect: Z,
        isStandaloneCommand: !0
    })
}

