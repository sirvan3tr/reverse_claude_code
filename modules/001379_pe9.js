function pe9(A, Q, B) {
    try {
        let G = new URL(A, "https://_");
        if (Q === "regex") {
            let Z = SU1(B);
            if (!Z) return !1;
            return Z.test(G.href) || Z.test(G.href.substring(G.origin.length))
        } else if (Q === "simple") return de9(G, B);
        return !1
    } catch (G) {
        return !1
    }
}

