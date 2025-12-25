function no5(A, Q = {}) {
    return A.split(io5).map((B) => {
        let G = B.trim().split(lo5).filter((Y) => Y && !!Y.trim()),
            Z = [];
        for (let Y = 0, J = G.length; Y < J; Y += 1) {
            let X = G[Y],
                I = !1,
                W = -1;
            while (!I && ++W < Yc2) {
                let K = Y$0[W],
                    V = K.isMultiMatch(X);
                if (V) Z.push(new K(V, Q)), I = !0
            }
            if (I) continue;
            W = -1;
            while (++W < Yc2) {
                let K = Y$0[W],
                    V = K.isSingleMatch(X);
                if (V) {
                    Z.push(new K(V, Q));
                    break
                }
            }
        }
        return Z
    })
}
