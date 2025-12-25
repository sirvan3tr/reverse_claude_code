function Yt8(A) {
    if (!A.includes(";")) return [A];
    let Q = A.slice(2, -1).split(";"),
        B = [];
    for (let G = 0; G < Q.length; G++) {
        let Z = Q[G];
        if (Z === "38" || Z === "48") {
            if (G + 2 < Q.length && Q[G + 1] === "5") {
                B.push(Q.slice(G, G + 3).join(";")), G += 2;
                continue
            } else if (G + 4 < Q.length && Q[G + 1] === "2") {
                B.push(Q.slice(G, G + 5).join(";")), G += 4;
                continue
            }
        }
        B.push(Z)
    }
    return B.map((G) => `\x1B[${G}m`)
}

