function FAQ(A, Q) {
    return A.some((B) => {
        let {
            hashValue: G
        } = Ie(Q, B.attribute);
        if (!G) return !0;
        let Z = VzA(B.seed, G, B.hashVersion || 2);
        if (Z === null) return !0;
        return !B.ranges.some((Y) => uuA(Z, Y))
    })
}

