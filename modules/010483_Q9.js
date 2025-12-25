function Q9(A, Q) {
    if (!A.trim() || !Q.trim()) return null;
    let B = Q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        G = new RegExp(`<${B}(?:\\s+[^>]*)?>([\\s\\S]*?)<\\/${B}>`, "gi"),
        Z, Y = 0,
        J = 0,
        X = new RegExp(`<${B}(?:\\s+[^>]*?)?>`, "gi"),
        I = new RegExp(`<\\/${B}>`, "gi");
    while ((Z = G.exec(A)) !== null) {
        let W = Z[1],
            K = A.slice(J, Z.index);
        Y = 0, X.lastIndex = 0;
        while (X.exec(K) !== null) Y++;
        I.lastIndex = 0;
        while (I.exec(K) !== null) Y--;
        if (Y === 0 && W) return W;
        J = Z.index + Z[0].length
    }
    return null
}

