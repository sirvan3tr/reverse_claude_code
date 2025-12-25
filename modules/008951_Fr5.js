function Fr5(A, Q) {
    if (!A) return {
        directory: Q || t1(),
        prefix: ""
    };
    let B = q4(A, Q);
    if (A.endsWith("/") || A.endsWith(Vr5)) return {
        directory: B,
        prefix: ""
    };
    let G = Ir5(B),
        Z = Wr5(A);
    return {
        directory: G,
        prefix: Z
    }
}

