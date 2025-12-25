function m2A(A, Q) {
    if (A.includes(Q)) return Q;
    let B = cY2(Q),
        Z = cY2(A).indexOf(B);
    if (Z !== -1) return A.substring(Z, Z + Q.length);
    return null
}

