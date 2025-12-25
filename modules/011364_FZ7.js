function FZ7(A) {
    let Q = A.find((Z) => Z.type === "user");
    if (!Q || Q.type !== "user") return "";
    let B = Q.message?.content,
        G = "";
    if (typeof B === "string") G = B.trim();
    else if (Array.isArray(B)) {
        let Z = B.find((Y) => Y.type === "text");
        if (Z && "text" in Z) G = Z.text.trim()
    }
    if (G = G.split(`
`)[0] || "", G.length > 50) G = G.substring(0, 50) + "...";
    return G
}

