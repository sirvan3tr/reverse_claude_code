function ys5(A) {
    let Q = A.trim().split(`
`).filter(Boolean),
        B = 0,
        G = 0,
        Z = 0,
        Y = new Map;
    for (let J of Q) {
        let X = J.split("\t");
        if (X.length < 3) continue;
        Z++;
        let I = X[0],
            W = X[1],
            K = X.slice(2).join("\t"),
            V = I === "-" || W === "-",
            H = V ? 0 : parseInt(I ?? "0", 10) || 0,
            D = V ? 0 : parseInt(W ?? "0", 10) || 0;
        if (B += H, G += D, Y.size < h$0) Y.set(K, {
            added: H,
            removed: D,
            isBinary: V
        })
    }
    return {
        stats: {
            filesCount: Z,
            linesAdded: B,
            linesRemoved: G
        },
        perFileStats: Y
    }
}

