function F09(A, Q = "") {
    let B = A > 0 ? "-" : "+",
        G = Math.abs(A),
        Z = Math.trunc(G / 60),
        Y = G % 60;
    if (Y === 0) return B + String(Z);
    return B + String(Z) + Q + ZG(Y, 2)
}

