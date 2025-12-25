function iY2(A, Q, B, G = 4) {
    let Y = (A.split(Q)[0] ?? "").split(/\r?\n/).length - 1,
        J = lY2(A, Q, B).split(/\r?\n/),
        X = Math.max(0, Y - G),
        I = Y + G + B.split(/\r?\n/).length;
    return {
        snippet: J.slice(X, I).join(`
`),
        startLine: X + 1
    }
}

