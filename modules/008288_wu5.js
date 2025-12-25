function wu5(A, Q) {
    let {
        messageId: B,
        toolUseConfirm: G,
        onDone: Z,
        completionType: Y,
        languageName: J
    } = A;
    if (rF0("accept", Y, J, B), Q?.feedback) n("tengu_accept_with_instructions_submitted", {
        instructions_length: Q.feedback.length
    });
    Z(), G.onAllow(G.input, [], Q?.feedback)
}

