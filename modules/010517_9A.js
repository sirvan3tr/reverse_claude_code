function _9A(A) {
    if (A.type !== "assistant") return null;
    if (Array.isArray(A.message.content)) return A.message.content.filter((Q) => Q.type === "text").map((Q) => Q.type === "text" ? Q.text : "").join(`
`).trim() || null;
    return null
}

