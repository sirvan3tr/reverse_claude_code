var F8 = O(() => {
    e2();
    K5();
    KVQ();
    HVQ();
    Xg();
    Q0();
    c1();
    FQ();
    NZA();
    Ki();
    vg1 = l(JA(), 1), _rA = l(WVQ(), 1), WiQ = {};
    F1A = W0(() => {
        if (YW()) return null;
        let A = rD8(LAQ);
        return A.initialized.then(() => {
            kg1 = !0
        }), A
    }), Ig = W0(async () => {
        let A = F1A();
        if (!A) return null;
        return await A.initialized, A.client
    });
    $X = W0(async (A) => {
        if (YW()) return !1;
        let Q = F1A();
        if (!Q) return !1;
        await Q.initialized;
        let B = Q.client.checkGate(A);
        return WiQ[A] = B, B
    });
    sD8 = W0(async (A, Q) => {
        if (YW()) return Q;
        let B = F1A();
        if (!B) return Q;
        await B.initialized;
        let G = B.client.getExperiment(A);
        if (Object.keys(G.value).length === 0) return Q;
        return G.value
    });
    tD8 = W0(iy);
    eD8 = W0(async (A) => {
        let Q = await $X(A);
        d0((B) => {
            if (B.cachedStatsigGates[A] === Q) return B;
            return {
                ...B,
                cachedStatsigGates: {
                    ...B.cachedStatsigGates,
                    [A]: Q
                }
            }
        })
    })
});

