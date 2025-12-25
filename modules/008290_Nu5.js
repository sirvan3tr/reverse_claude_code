function Nu5(A, Q) {
    let {
        messageId: B,
        toolUseConfirm: G,
        onDone: Z,
        onReject: Y,
        completionType: J,
        languageName: X
    } = A;
    rF0("reject", J, X, B, Q?.hasFeedback), Z(), Y(), G.onReject(Q?.feedback)
}
