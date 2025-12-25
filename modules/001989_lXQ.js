function lXQ(A, Q, B) {
    let G = A.indexOf(Q);
    if (G === -1) return A;
    let Z = Q.length,
        Y = 0,
        J = "";
    do J += A.slice(Y, G) + Q + B, Y = G + Z, G = A.indexOf(Q, Y); while (G !== -1);
    return J += A.slice(Y), J
}

