function qJ1(A) {
    if (A.type !== "assistant") return !1;
    if (!Array.isArray(A.message.content)) return !1;
    return A.message.content.every((Q) => Q.type === "thinking")
}

