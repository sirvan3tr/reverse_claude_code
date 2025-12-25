function bs3(A) {
    if (A.type !== "assistant") return !1;
    let Q = A.message?.content;
    if (!Q || !Array.isArray(Q)) return !1;
    return Q.some((B) => B.type === "text" && typeof B.text === "string" && B.text.trim().length > 0)
}

