function lU0(A = R4A()) {
    try {
        let Q = MK1(A);
        return Object.keys(Q).sort((G, Z) => Hs.gt(G, Z, {
            loose: !0
        }) ? 1 : -1).map((G) => {
            let Z = Q[G];
            if (!Z || Z.length === 0) return null;
            let Y = Z.filter(Boolean);
            if (Y.length === 0) return null;
            return [G, Y]
        }).filter((G) => G !== null)
    } catch (Q) {
        return t(Q instanceof Error ? Q : Error("Failed to get release notes")), []
    }
}

