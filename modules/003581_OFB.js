function OFB(A, Q, B) {
    let G = U23(Q);
    for (let Z = 0; Z < A.length; Z++) {
        let Y = A[Z];
        if (Y(G, B)) return !0
    }
    return !1
}

