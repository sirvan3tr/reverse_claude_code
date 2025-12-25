function w77(A) {
    if (A.type !== "user" && A.type !== "assistant") return "";
    let Q = "message" in A ? A.message?.content : void 0;
    if (!Q) return "";
    if (typeof Q === "string") return Q;
    if (Array.isArray(Q)) return Q.map((B) => {
        if (typeof B === "string") return B;
        if ("text" in B && typeof B.text === "string") return B.text;
        return ""
    }).filter(Boolean).join(" ");
    return ""
}

