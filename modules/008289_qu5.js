function qu5(A) {
    let {
        messageId: Q,
        path: B,
        toolUseConfirm: G,
        toolPermissionContext: Z,
        onDone: Y,
        completionType: J,
        languageName: X,
        operationType: I
    } = A;
    rF0("accept", J, X, Q);
    let W = B ? jX1(B, I, Z) : [];
    Y(), G.onAllow(G.input, W)
}

