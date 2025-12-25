function EV1(A, Q) {
    let B = vI(A, Q?.in),
        G = B.getFullYear(),
        Z = Hq(B, 0);
    Z.setFullYear(G + 1, 0, 4), Z.setHours(0, 0, 0, 0);
    let Y = b4A(Z),
        J = Hq(B, 0);
    J.setFullYear(G, 0, 4), J.setHours(0, 0, 0, 0);
    let X = b4A(J);
    if (B.getTime() >= Y.getTime()) return G + 1;
    else if (B.getTime() >= X.getTime()) return G;
    else return G - 1
}
