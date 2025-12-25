function U89(A) {
    let Q = fV(A);
    if (Q.length === 0) return "other";
    for (let B of Q) {
        let G = B.split(" ")[0] || "";
        if (h97.includes(G)) return G
    }
    return "other"
}

