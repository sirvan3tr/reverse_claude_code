function O4A(A) {
    if (typeof A === "string") return A;
    if (Array.isArray(A)) return A.filter((Q) => Q.type === "text").map((Q) => Q.type === "text" ? Q.text : "").join(`
`).trim() || null;
    return null
}

