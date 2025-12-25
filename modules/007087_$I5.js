function $I5(A, Q, B) {
    let G = A.match(B.other.indentCodeCompensation);
    if (G === null) return Q;
    let Z = G[1];
    return Q.split(`
`).map((Y) => {
        let J = Y.match(B.other.beginningSpace);
        if (J === null) return Y;
        let [X] = J;
        if (X.length >= Z.length) return Y.slice(Z.length);
        return Y
    }).join(`
`)
}
