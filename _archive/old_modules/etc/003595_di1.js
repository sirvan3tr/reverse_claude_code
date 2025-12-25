var di1 = "/",
    H23 = "//",
    jFB = ".",
    D23 = "..",
    F23 = "string",
    E23, LFB, z23, C23, pi1 = (A) => typeof A === "object" && A !== null && !(A instanceof RegExp),
    MFB = (A) => {
        let Q = $A1(A).flat();
        if (!Q.every((B) => typeof B === F23)) throw TypeError(`Non-string provided as watch path: ${Q}`);
        return Q.map(TFB)
    },
    RFB = (A) => {
        let Q = A.replace(E23, di1),
            B = !1;
        if (Q.startsWith(H23)) B = !0;
        while (Q.match(LFB)) Q = Q.replace(LFB, di1);
        if (B) Q = di1 + Q;
        return Q
    },
    TFB = (A) => RFB(l3.normalize(RFB(A))),
    _FB = (A = "") => (Q) => {
        if (typeof Q === "string") return TFB(l3.isAbsolute(Q) ? Q : l3.join(A, Q));
        else return Q
    },
    q23 = (A, Q) => {
        if (l3.isAbsolute(A)) return A;
        return l3.join(Q, A)
    },
    N23, L23 = "stat",
    O23 = "lstat",
    ci1, xFB;
