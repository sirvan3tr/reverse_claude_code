var wY = O(() => {
    KzA();
    qAQ();
    Xg();
    Q0();
    c1();
    KNA();
    FQ();
    dE();
    o0();
    $fA = new Map, qD1 = new Map, CfA = new Set;
    _M0 = W0(() => {
        if (!D6A()) return null;
        let A = wK9(),
            Q = "https://api.anthropic.com/",
            G = uZ(!0) || q9() ? aY() : {
                headers: {},
                error: "trust not established"
            };
        jM0 = !G.error;
        let Y = new ZmA({
            apiHost: Q,
            clientKey: OAQ,
            attributes: A,
            remoteEval: !0,
            cacheKeyAttributes: ["id"],
            ...G.error ? {} : {
                apiHostRequestHeaders: G.headers
            },
            ...{}
        });
        RFA = Y;
        let J = Y.init({
            timeout: 5000
        }).then(async (X) => {
            if (RFA !== Y) return;
            let I = Y.getPayload();
            if (I?.features) {
                let W = {};
                for (let [K, V] of Object.entries(I.features)) {
                    let H = V;
                    if ("value" in H && !("defaultValue" in H)) W[K] = {
                        ...H,
                        defaultValue: H.value
                    };
                    else W[K] = H;
                    if (H.source === "experiment" && H.experimentResult) {
                        let {
                            experimentResult: D,
                            experiment: F
                        } = H;
                        if (F?.key && D.variationId !== void 0) $fA.set(K, {
                            experimentId: F.key,
                            variationId: D.variationId
                        })
                    }
                }
                await Y.setPayload({
                    ...I,
                    features: W
                });
                for (let [K, V] of Object.entries(W))
                    if ("value" in V) qD1.set(K, V.value);
                for (let K of CfA) ND1(K);
                CfA.clear()
            }
        }).catch((X) => {});
        return process.on("beforeExit", () => {
            RFA?.destroy()
        }), process.on("exit", () => {
            RFA?.destroy()
        }), {
            client: Y,
            initialized: J
        }
    }), TFA = W0(async () => {
        let A = _M0();
        if (!A) return null;
        if (!jM0) {
            if (uZ(!0) || q9()) {
                if (!aY().error) {
                    if (LD1(), A = _M0(), !A) return null
                }
            }
        }
        return await A.initialized, oJ7(), A.client
    });
    TM0 = W0(async (A, Q) => {
        let B = await qK9(A, Q, !1),
            G = b1();
        if (Ze(G.cachedGrowthBookFeatures?.[A], B)) return;
        d0((Z) => ({
            ...Z,
            cachedGrowthBookFeatures: {
                ...Z.cachedGrowthBookFeatures ?? {},
                [A]: B
            }
        }))
    })
});

