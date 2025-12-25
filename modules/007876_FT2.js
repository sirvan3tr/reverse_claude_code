function FT2(A) {
    if (!A.content) return 0;
    if (typeof A.content === "string") return iG(A.content);
    return A.content.reduce((Q, B) => {
        if (B.type === "text") return Q + iG(B.text);
        else if (B.type === "image") return Q + DT2;
        return Q
    }, 0)
}

