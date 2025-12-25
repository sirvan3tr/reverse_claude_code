function bA7(A) {
    if (A.type === "assistant") {
        let Q = A.message.content[0];
        if (Q?.type === "text" && Q.text.trim().length > 0) return !0
    }
    return !1
}

