function W97(A) {
    let Q = A[A.length - 1];
    if (!Q || Q.type !== "assistant") return A;
    let B = Q.message.content,
        G = B[B.length - 1];
    if (!G || !t69(G)) return A;
    let Z = B.length - 1;
    while (Z >= 0) {
        let X = B[Z];
        if (!X || !t69(X)) break;
        Z--
    }
    n("tengu_filtered_trailing_thinking_block", {
        messageUUID: Q.uuid,
        blocksRemoved: B.length - Z - 1,
        remainingBlocks: Z + 1
    });
    let Y = Z < 0 ? [{
            type: "text",
            text: "[No message content]",
            citations: []
        }] : B.slice(0, Z + 1),
        J = [...A];
    return J[A.length - 1] = {
        ...Q,
        message: {
            ...Q.message,
            content: Y
        }
    }, J
}
