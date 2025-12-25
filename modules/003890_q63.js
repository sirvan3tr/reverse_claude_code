function q63(A) {
    let Q = A.find((G) => G.type === "user");
    if (!Q) return "";
    let B = Q.message.content;
    if (typeof B === "string") return B;
    if (Array.isArray(B)) {
        let G = B.find((Z) => Z.type === "text");
        if (G && G.type === "text") return G.text
    }
    return ""
}

