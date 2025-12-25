function U17(A, Q, B = R4A()) {
    try {
        let G = MK1(B),
            Z = Hs.coerce(A),
            Y = Q ? Hs.coerce(Q) : null;
        if (!Y || Z && Hs.gt(Z, Y, {
                loose: !0
            })) return Object.entries(G).filter(([J]) => !Y || Hs.gt(J, Y, {
            loose: !0
        })).sort(([J], [X]) => Hs.gt(J, X, {
            loose: !0
        }) ? -1 : 1).flatMap(([J, X]) => X).filter(Boolean).slice(0, C17)
    } catch (G) {
        return t(G instanceof Error ? G : Error("Failed to get release notes")), []
    }
    return []
}

