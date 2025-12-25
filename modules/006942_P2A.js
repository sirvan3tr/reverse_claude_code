var P2A = O(() => {
    bA();
    LZ2();
    bPA();
    zo();
    xP = l(JA(), 1), yP = l(JA(), 1), gw = yP.memo(function({
        code: Q,
        filePath: B,
        width: G,
        dim: Z = !1
    }) {
        let Y = yP.useRef(null),
            [J, X] = yP.useState(G || iJ5),
            [I] = A2(),
            K = U$().syntaxHighlightingDisabled ?? !1,
            V = yP.useMemo(() => {
                if (K) return null;
                let D = E72();
                if (!D) return null;
                return new D(Q, B)
            }, [Q, B, K]);
        yP.useEffect(() => {
            if (!G && Y.current) {
                let {
                    width: D
                } = ll1(Y.current);
                if (D > 0) X(D - 2)
            }
        }, [G]);
        let H = yP.useMemo(() => {
            if (V === null) return null;
            return V.render(I, J, Z)
        }, [V, I, J, Z]);
        return xP.createElement(T, {
            ref: Y
        }, H ? xP.createElement(T, {
            flexDirection: "column"
        }, H.map((D, F) => xP.createElement(C, {
            key: F
        }, xP.createElement(_3, null, D)))) : xP.createElement(NZ2, {
            code: Q,
            filePath: B,
            dim: Z,
            skipColoring: K
        }))
    })
});
