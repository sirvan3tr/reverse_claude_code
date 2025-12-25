function epA(A, Q = 300000) {
    let B = new Map,
        G = async (...Z) => {
            let Y = JSON.stringify(Z),
                J = B.get(Y),
                X = Date.now();
            if (!J) {
                let I = await A(...Z);
                return B.set(Y, {
                    value: I,
                    timestamp: X,
                    refreshing: !1
                }), I
            }
            if (J && X - J.timestamp > Q && !J.refreshing) return J.refreshing = !0, A(...Z).then((I) => {
                B.set(Y, {
                    value: I,
                    timestamp: Date.now(),
                    refreshing: !1
                })
            }).catch((I) => {
                t(I instanceof Error ? I : Error(String(I))), B.delete(Y)
            }), J.value;
            return B.get(Y).value
        };
    return G.cache = {
        clear: () => B.clear()
    }, G
}
