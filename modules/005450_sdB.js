function sdB(A, Q = null) {
    try {
        let B = A.split(".");
        if (B.length !== 3) return !1;
        let [G] = B;
        if (!G) return !1;
        let Z = JSON.parse(atob(G));
        if ("typ" in Z && Z?.typ !== "JWT") return !1;
        if (!Z.alg) return !1;
        if (Q && (!("alg" in Z) || Z.alg !== Q)) return !1;
        return !0
    } catch {
        return !1
    }
}

