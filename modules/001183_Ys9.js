function Ys9(A, Q, B) {
    var G = B - 1,
        Z = A.length;
    while (++G < Z)
        if (A[G] === Q) return G;
    return -1
}
