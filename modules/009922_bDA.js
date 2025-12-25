function bDA(A) {
    return (Q, B = {}) => {
        let G = B.width,
            Z = G && A.matchPatterns[G] || A.matchPatterns[A.defaultMatchWidth],
            Y = Q.match(Z);
        if (!Y) return null;
        let J = Y[0],
            X = G && A.parsePatterns[G] || A.parsePatterns[A.defaultParseWidth],
            I = Array.isArray(X) ? CQ7(X, (V) => V.test(J)) : zQ7(X, (V) => V.test(J)),
            W;
        W = A.valueCallback ? A.valueCallback(I) : I, W = B.valueCallback ? B.valueCallback(W) : W;
        let K = Q.slice(J.length);
        return {
            value: W,
            rest: K
        }
    }
}

