function pmB(A) {
    if (A.type !== "assistant" || !A.message?.content) return 0;
    let Q = "";
    if (typeof A.message.content === "string") Q = A.message.content;
    else if (Array.isArray(A.message.content)) Q = A.message.content.filter((B) => B.type === "text").map((B) => B.text || "").join(`
`);
    return iG(Q)
}
