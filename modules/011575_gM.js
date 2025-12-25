function gM(A) {
    let Q = FJ7(A, "(");
    if (Q === -1) return {
        toolName: A
    };
    let B = EJ7(A, ")");
    if (B === -1 || B <= Q) return {
        toolName: A
    };
    if (B !== A.length - 1) return {
        toolName: A
    };
    let G = A.substring(0, Q),
        Z = A.substring(Q + 1, B);
    if (!G || Z === void 0) return {
        toolName: A
    };
    let Y = DJ7(Z);
    return {
        toolName: G,
        ruleContent: Y
    }
}

