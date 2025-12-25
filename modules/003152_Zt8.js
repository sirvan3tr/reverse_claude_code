function Zt8(A, Q) {
    A = A.slice(Q);
    let B = Gt8(A);
    if (B === -1) return;
    return A.slice(0, B + 1)
}

