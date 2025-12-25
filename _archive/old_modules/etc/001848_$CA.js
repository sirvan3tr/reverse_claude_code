var $CA = U((t6Q) => {
    Object.defineProperty(t6Q, "__esModule", {
        value: !0
    });
    var nW4 = CQ();
    XK();
    ydA();
    N5A();
    var aW4 = hdA(),
        CCA;

    function s6Q(A) {
        return CCA ? CCA.get(A) : void 0
    }

    function oW4(A) {
        let Q = s6Q(A);
        if (!Q) return;
        let B = {};
        for (let [, [G, Z]] of Q) {
            if (!B[G]) B[G] = [];
            B[G].push(nW4.dropUndefinedKeys(Z))
        }
        return B
    }

    function rW4(A, Q, B, G, Z, Y) {
        let J = aW4.getActiveSpan();
        if (J) {
            let X = s6Q(J) || new Map,
                I = `${A}:${Q}@${G}`,
                W = X.get(Y);
            if (W) {
                let [, K] = W;
                X.set(Y, [I, {
                    min: Math.min(K.min, B),
                    max: Math.max(K.max, B),
                    count: K.count += 1,
                    sum: K.sum += B,
                    tags: K.tags
                }])
            } else X.set(Y, [I, {
                min: B,
                max: B,
                count: 1,
                sum: B,
                tags: Z
            }]);
            if (!CCA) CCA = new WeakMap;
            CCA.set(J, X)
        }
    }
    t6Q.getMetricSummaryJsonForSpan = oW4;
    t6Q.updateMetricSummaryOnActiveSpan = rW4
});
