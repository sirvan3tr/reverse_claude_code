var aWB = O(() => {
    zYA();
    lNA();
    cNA();
    HeA = l(JA(), 1);
    nWB = HeA.forwardRef(({
        borderColor: A,
        borderTopColor: Q,
        borderBottomColor: B,
        borderLeftColor: G,
        borderRightColor: Z,
        children: Y,
        ...J
    }, X) => {
        let [I] = A2(), W = BT(I), K = eNA(A, W), V = eNA(Q, W), H = eNA(B, W), D = eNA(G, W), F = eNA(Z, W);
        return HeA.default.createElement(lU, {
            ref: X,
            borderColor: K,
            borderTopColor: V,
            borderBottomColor: H,
            borderLeftColor: D,
            borderRightColor: F,
            ...J
        }, Y)
    });
    nWB.displayName = "ThemedBox";
    T = nWB
});
