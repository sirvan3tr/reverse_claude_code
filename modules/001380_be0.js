function be0(A, Q, B) {
    if (Q = Q === void 0 ? 1 : Q, Q < 0) Q = 0;
    else if (Q > 1) Q = 1;
    let G = ue9(A);
    if (B = B || G, B.length !== A) B = G;
    let Z = B.reduce((J, X) => X + J, 0);
    if (Z < 0.99 || Z > 1.01) B = G;
    let Y = 0;
    return B.map((J) => {
        let X = Y;
        return Y += J, [X, X + Q * J]
    })
}

