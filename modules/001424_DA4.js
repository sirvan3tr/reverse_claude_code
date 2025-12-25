function DA4(A, Q, B) {
    if (!Array.isArray(A)) return !1;
    let G = WAQ(Q) ? (Z) => CzA(Q, Z, B) : (Z) => Tc(Z, Q, B);
    for (let Z = 0; Z < A.length; Z++)
        if (A[Z] && G(A[Z])) return !0;
    return !1
}

