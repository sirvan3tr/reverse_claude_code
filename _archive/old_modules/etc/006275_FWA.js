async function FWA(A, Q) {
    let {
        limit: B,
        exact: G
    } = Q || {}, Z = await Bn(nQ()), Y = await ya(Z), J = A.toLowerCase().trim(), X = Y.filter((K) => {
        let V = K.customTitle?.toLowerCase().trim();
        if (!V) return !1;
        return G ? V === J : V.includes(J)
    }), I = new Map;
    for (let K of X) {
        let V = rJ(K);
        if (V) {
            let H = I.get(V);
            if (!H || K.modified > H.modified) I.set(V, K)
        }
    }
    let W = Array.from(I.values());
    if (W.sort((K, V) => V.modified.getTime() - K.modified.getTime()), B) return W.slice(0, B);
    return W
}
