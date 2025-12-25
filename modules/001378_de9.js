function de9(A, Q) {
    try {
        let B = new URL(Q.replace(/^([^:/?]*)\./i, "https://$1.").replace(/\*/g, "_____"), "https://_____"),
            G = [
                [A.host, B.host, !1],
                [A.pathname, B.pathname, !0]
            ];
        if (B.hash) G.push([A.hash, B.hash, !1]);
        return B.searchParams.forEach((Z, Y) => {
            G.push([A.searchParams.get(Y) || "", Z, !1])
        }), !G.some((Z) => !me9(Z[0], Z[1], Z[2]))
    } catch (B) {
        return !1
    }
}

