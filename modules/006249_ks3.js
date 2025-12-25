function ks3(A) {
    if (A.type !== "user") return !1;
    if (A.isMeta) return !1;
    let Q = A.message?.content;
    if (!Q) return !1;
    if (typeof Q === "string") return Q.trim().length > 0;
    if (Array.isArray(Q)) return Q.some((B) => B.type === "text" || B.type === "image" || B.type === "document");
    return !1
}

