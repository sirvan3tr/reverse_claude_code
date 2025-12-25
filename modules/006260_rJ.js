function rJ(A) {
    if (A.sessionId) return A.sessionId;
    return A.messages[0]?.sessionId
}

