function vU1(A) {
    let Q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1,
        B = FzA(A),
        G = yU1(A),
        {
            streamingHost: Z,
            streamingHostRequestHeaders: Y
        } = A.getApiHosts(),
        J = A.getClientKey();
    if (Q) f3A.add(B);
    if (qE.backgroundSync && f3A.has(B) && vx.EventSource) {
        if (b3A.has(B)) return;
        let X = {
            src: null,
            host: Z,
            clientKey: J,
            headers: Y,
            cb: (I) => {
                try {
                    if (I.type === "features-updated") {
                        let W = k3A.get(B);
                        W && W.forEach((K) => {
                            xU1(K)
                        })
                    } else if (I.type === "features") {
                        let W = JSON.parse(I.data);
                        ne0(B, G, W)
                    }
                    X.errors = 0
                } catch (W) {
                    ae0(X)
                }
            },
            errors: 0,
            state: "active"
        };
        b3A.set(B, X), bU1(X)
    }
}

