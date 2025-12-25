function MO1(A, Q = 300000) {
    let B = new Map,
        G = (...Z) => {
            let Y = JSON.stringify(Z),
                J = B.get(Y),
                X = Date.now();
            if (!J) {
                let I = A(...Z);
                return B.set(Y, {
                    value: I,
                    timestamp: X,
                    refreshing: !1
                }), I
            }
            if (J && X - J.timestamp > Q && !J.refreshing) return J.refreshing = !0, Promise.resolve().then(() => {
                let I = A(...Z);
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

