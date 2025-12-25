async function ya(A, Q) {
    let B = jA(),
        G = Zm(),
        Z = await O12();
    if (A.length <= 1) {
        if (Z) {
            let X = vK(nQ());
            return Y12(X)
        }
        return gBA(Q)
    }
    try {
        B.statSync(G)
    } catch {
        return gBA(Q)
    }
    let Y = A.map((X) => bc(X)),
        J = [];
    try {
        let X = B.readdirSync(G);
        for (let I of X) {
            if (!I.isDirectory()) continue;
            let W = I.name;
            if (Y.some((V) => W === V || W.startsWith(V + "-"))) J.push(LR(G, W))
        }
    } catch {
        return gBA(Q)
    }
    if (J.length === 0) return gBA(Q);
    if (Z) {
        let X = [];
        for (let I of J) {
            let W = await Y12(I);
            X.push(...W)
        }
        return f8A(X).map((I, W) => ({
            ...I,
            value: W
        }))
    }
    return w50(J, !0, Q)
}
