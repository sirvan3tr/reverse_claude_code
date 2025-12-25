function ik2(A) {
    let {
        toolUseConfirm: Q,
        toolUseContext: B,
        onDone: G,
        onReject: Z,
        verbose: Y
    } = A, {
        command: J,
        description: X
    } = M9.inputSchema.parse(Q.input), I = p9A(J);
    if (I) {
        let {
            server: W,
            toolName: K,
            args: V
        } = I;
        return N7.default.createElement(ck2, {
            toolUseConfirm: Q,
            toolUseContext: B,
            onDone: G,
            verbose: Y,
            onReject: Z,
            serverName: W,
            toolName: K,
            args: V
        })
    }
    return N7.default.createElement(Bd5, {
        toolUseConfirm: Q,
        toolUseContext: B,
        onDone: G,
        onReject: Z,
        verbose: Y,
        command: J,
        description: X
    })
}

