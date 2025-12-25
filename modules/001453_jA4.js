function jA4(A, Q) {
    let B = new Set,
        G = Q && Q.features ? Q.features : A.global.features || {},
        Z = Q && Q.experiments ? Q.experiments : A.global.experiments || [];
    return Object.keys(G).forEach((Y) => {
        let J = G[Y];
        if (J.rules) {
            for (let X of J.rules)
                if (X.variations) {
                    if (B.add(X.hashAttribute || "id"), X.fallbackAttribute) B.add(X.fallbackAttribute)
                }
        }
    }), Z.map((Y) => {
        if (B.add(Y.hashAttribute || "id"), Y.fallbackAttribute) B.add(Y.fallbackAttribute)
    }), Array.from(B)
}
