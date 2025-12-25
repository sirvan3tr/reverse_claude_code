var wt8 = (A, Q = 2) => {
        return A.replace(/^\t+/gm, (B) => " ".repeat(B.length * Q))
    },
    KWB;
