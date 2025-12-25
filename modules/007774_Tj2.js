function Tj2({
    processId: A,
    asyncResponse: Q,
    hookName: B,
    hookEvent: G,
    command: Z,
    shellCommand: Y,
    toolName: J
}) {
    let X = Q.asyncTimeout || 15000;
    k(`Hooks: Registering async hook ${A} (${B}) with timeout ${X}ms`), Kd.set(A, {
        processId: A,
        hookName: B,
        hookEvent: G,
        toolName: J,
        command: Z,
        startTime: Date.now(),
        timeout: X,
        stdout: "",
        stderr: "",
        responseAttachmentSent: !1,
        shellCommand: Y
    })
}

