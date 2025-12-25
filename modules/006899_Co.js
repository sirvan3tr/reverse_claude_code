var Co = O(() => {
    bA();
    X72();
    bPA();
    zo();
    jP = l(JA(), 1), fPA = l(JA(), 1), JL = fPA.memo(function({
        patch: Q,
        dim: B,
        filePath: G,
        firstLine: Z,
        width: Y,
        skipHighlighting: J = !1
    }) {
        let [X] = A2(), W = U$().syntaxHighlightingDisabled ?? !1, K = fPA.useMemo(() => {
            if (J || W) return null;
            let H = F72();
            if (!H) return null;
            return new H(Q, Z, G)
        }, [J, W, Q, Z, G]), V = fPA.useMemo(() => {
            if (K === null) return null;
            let H = Math.max(1, Math.floor(Y));
            return K.render(X, H, B)
        }, [K, X, Y, B]);
        return jP.createElement(T, null, V ? jP.createElement(T, {
            flexDirection: "column"
        }, V.map((H, D) => jP.createElement(C, {
            key: D
        }, jP.createElement(_3, null, H)))) : jP.createElement(J72, {
            patch: Q,
            dim: B,
            width: Y
        }))
    })
});

