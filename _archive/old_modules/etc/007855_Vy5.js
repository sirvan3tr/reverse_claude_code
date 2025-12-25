function Vy5(A, Q) {
    let B = Xa(A);
    try {
        let G = Q ?? h0(),
            Z = Xa(To(G));
        if (B === Z) return !0
    } catch {}
    try {
        let G = Xa(rC(Q));
        if (B === G) return !0
    } catch {}
    try {
        if (new Set(hj2.map((Z) => Xa(h2A(Z)))).has(B)) return !0
    } catch {}
    return !1
}
