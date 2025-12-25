function Y43(A, Q) {
    if (!i93.test(A)) return !1;
    try {
        let [B] = A.split(".");
        if (!B) return !1;
        let G = B.replace(/-/g, "+").replace(/_/g, "/").padEnd(B.length + (4 - B.length % 4) % 4, "="),
            Z = JSON.parse(atob(G));
        if (typeof Z !== "object" || Z === null) return !1;
        if ("typ" in Z && Z?.typ !== "JWT") return !1;
        if (!Z.alg) return !1;
        if (Q && Z.alg !== Q) return !1;
        return !0
    } catch {
        return !1
    }
}

