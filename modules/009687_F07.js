function F07(A) {
    if (!A) return !1;
    if (A.type === "assistant") {
        let Q = KC(A.message.content);
        return Q?.type === "text" || Q?.type === "thinking" || Q?.type === "redacted_thinking"
    }
    if (A.type === "user") {
        let Q = A.message.content;
        if (!Array.isArray(Q) || Q.length === 0) return !1;
        return Q.every((B) => ("type" in B) && B.type === "tool_result")
    }
    return !1
}
