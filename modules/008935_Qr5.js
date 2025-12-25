function Qr5(A, Q, {
    includeMatches: B = P6.includeMatches,
    includeScore: G = P6.includeScore
} = {}) {
    let Z = [];
    if (B) Z.push(eo5);
    if (G) Z.push(Ar5);
    return A.map((Y) => {
        let {
            idx: J
        } = Y, X = {
            item: Q[J],
            refIndex: J
        };
        if (Z.length) Z.forEach((I) => {
            I(Y, X)
        });
        return X
    })
}
