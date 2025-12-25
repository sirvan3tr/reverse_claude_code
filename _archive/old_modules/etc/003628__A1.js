function _A1({
    ruleValues: A,
    ruleBehavior: Q
}, B) {
    if (A.length < 1) return !0;
    let G = A.map(s5),
        Z = gB(B) || h23(B) || m23();
    try {
        let Y = Z.permissions || {},
            J = Y[Q] || [],
            X = new Set(J),
            I = G.filter((V) => !X.has(V));
        if (I.length === 0) return !0;
        let W = {
                ...Z,
                permissions: {
                    ...Y,
                    [Q]: [...J, ...I]
                }
            },
            K = nB(B, W);
        if (K.error) throw K.error;
        return !0
    } catch (Y) {
        return t(Y instanceof Error ? Y : Error(String(Y))), !1
    }
}
