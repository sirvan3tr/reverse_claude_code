function hA7(A) {
    if (A.type === "assistant") {
        let Q = A.message.content[0];
        if (Q?.type === "thinking" || Q?.type === "redacted_thinking") return !0
    }
    if (A.type === "attachment") return !0;
    if (A.type === "system") return !0;
    return !1
}

