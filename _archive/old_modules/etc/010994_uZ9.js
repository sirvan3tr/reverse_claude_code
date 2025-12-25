function uZ9({
    tabs: A,
    selectedIndex: Q,
    availableWidth: B,
    showAllProjects: G = !1
}) {
    let Z = G ? "Resume (All Projects)" : "Resume",
        Y = Z.length + 1,
        J = Math.max(W77, K77),
        X = B - Y - J - 2,
        I = Math.max(0, Math.min(Q, A.length - 1)),
        W = Math.max(20, Math.floor(X / 2)),
        K = A.map((L) => V77(L, W)),
        V = 0,
        H = A.length;
    if (K.reduce((L, N, M) => L + N + (M < K.length - 1 ? 1 : 0), 0) > X) {
        let L = X - I77,
            N = K[I] ?? 0;
        V = I, H = I + 1;
        while (V > 0 || H < A.length) {
            let M = V > 0,
                R = H < A.length;
            if (M) {
                let j = (K[V - 1] ?? 0) + 1;
                if (N + j <= L) {
                    V--, N += j;
                    continue
                }
            }
            if (R) {
                let j = (K[H] ?? 0) + 1;
                if (N + j <= L) {
                    H++, N += j;
                    continue
                }
            }
            break
        }
    }
    let F = V,
        E = A.length - H,
        z = A.slice(V, H),
        $ = z.map((L, N) => V + N);
    return e4A.default.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, e4A.default.createElement(C, {
        color: "suggestion"
    }, Z), F > 0 && e4A.default.createElement(C, {
        dimColor: !0
    }, kZ9, F), z.map((L, N) => {
        let R = $[N] === I,
            j = L === gL0 ? L : `#${H77(L,W-gbA)}`;
        return e4A.default.createElement(C, {
            key: L,
            backgroundColor: R ? "suggestion" : void 0,
            color: R ? "inverseText" : void 0,
            bold: R
        }, " ", j, " ")
    }), E > 0 ? e4A.default.createElement(C, {
        dimColor: !0
    }, bZ9, E, fZ9) : e4A.default.createElement(C, {
        dimColor: !0
    }, hZ9))
}
