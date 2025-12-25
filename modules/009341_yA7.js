function yA7({
    message: A,
    addMargin: Q,
    verbose: B
}) {
    let {
        hookCount: G,
        hookInfos: Z,
        hookErrors: Y,
        preventedContinuation: J,
        stopReason: X
    } = A, {
        columns: I
    } = KB();
    if (Y.length === 0 && !J) return null;
    return Y5.createElement(T, {
        flexDirection: "row",
        marginTop: Q ? 1 : 0,
        width: "100%"
    }, Y5.createElement(T, {
        minWidth: 2
    }, Y5.createElement(C, null, yX)), Y5.createElement(T, {
        flexDirection: "column",
        width: I - 10
    }, Y5.createElement(C, null, "Ran ", Y5.createElement(C, {
        bold: !0
    }, G), " stop", " ", G === 1 ? "hook" : "hooks"), B && Z.length > 0 && Z.map((W, K) => Y5.createElement(C, {
        key: `cmd-${K}`
    }, "⎿  ", W.command === "prompt" ? `prompt: ${W.promptText||""}` : `command: ${W.command}`)), J && X && Y5.createElement(C, null, "⎿  ", X), Y.length > 0 && Y.map((W, K) => Y5.createElement(C, {
        key: K
    }, "⎿  Stop hook error: ", W))))
}

