function NbA({
    ratio: A,
    width: Q,
    fillColor: B,
    emptyColor: G
}) {
    let Z = Math.min(1, Math.max(0, A)),
        Y = Math.floor(Z * Q),
        J = [qbA[qbA.length - 1].repeat(Y)];
    if (Y < Q) {
        let X = Z * Q - Y,
            I = Math.floor(X * qbA.length);
        J.push(qbA[I]);
        let W = Q - Y - 1;
        if (W > 0) J.push(qbA[0].repeat(W))
    }
    return V39.default.createElement(C, {
        color: B,
        backgroundColor: G
    }, J.join(""))
}
