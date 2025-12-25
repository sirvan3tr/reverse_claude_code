function $IB(A, Q, B, G = 0, Z) {
    let Y = qY(Q),
        J = A.length;
    if (Y >= J - 2) return Q.substring(0, J);
    let X;
    if (B === "center") X = Math.floor((J - Y) / 2);
    else if (B === "start") X = G + 1;
    else X = J - Y - G - 1;
    X = Math.max(1, Math.min(X, J - Y - 1));
    let I = Z.repeat(X - 1),
        W = Z.repeat(J - X - Y - 1);
    return A.substring(0, 1) + I + Q + W + A.substring(A.length - 1)
}
