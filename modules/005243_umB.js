function umB(A) {
    for (let Q of A)
        if (Q.role === "assistant" && Array.isArray(Q.content)) {
            for (let B of Q.content)
                if (typeof B === "object" && B !== null && "type" in B && (B.type === "thinking" || B.type === "redacted_thinking")) return !0
        } return !1
}

