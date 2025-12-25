function f4A(A, Q = "") {
    let B = A > 0 ? "-" : "+",
        G = Math.abs(A),
        Z = ZG(Math.trunc(G / 60), 2),
        Y = ZG(G % 60, 2);
    return B + Z + Q + Y
}
