function Z09(A) {
    return (Q, B = {}) => {
        let G = Q.match(A.matchPattern);
        if (!G) return null;
        let Z = G[0],
            Y = Q.match(A.parsePattern);
        if (!Y) return null;
        let J = A.valueCallback ? A.valueCallback(Y[0]) : Y[0];
        J = B.valueCallback ? B.valueCallback(J) : J;
        let X = Q.slice(Z.length);
        return {
            value: J,
            rest: X
        }
    }
}
