function uW1(A, Q, B, G, Z, Y) {
    let J = typeof A === "string" ? A : A.displayText,
        X = Q.substring(0, G) + J + Q.substring(G + B.length);
    Z(X);
    let I = G + J.length;
    Y(I)
}
