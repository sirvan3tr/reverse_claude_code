function A97(A) {
    if (A.type !== "user") return !1;
    let Q = A.message.content;
    if (typeof Q === "string") return !1;
    return Q.some((B) => B.type === "tool_result")
}

