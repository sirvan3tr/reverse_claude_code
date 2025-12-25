var $7Q = U((C7Q) => {
    Object.defineProperty(C7Q, "__esModule", {
        value: !0
    });
    var E$4 = x5A(),
        z$4 = y5A(),
        C$4 = ve(),
        $$4 = v5A(),
        U$4 = (A, Q = {}) => {
            let B = z$4.initMetric("CLS", 0),
                G, Z = 0,
                Y = [],
                J = (I) => {
                    I.forEach((W) => {
                        if (!W.hadRecentInput) {
                            let K = Y[0],
                                V = Y[Y.length - 1];
                            if (Z && Y.length !== 0 && W.startTime - V.startTime < 1000 && W.startTime - K.startTime < 5000) Z += W.value, Y.push(W);
                            else Z = W.value, Y = [W];
                            if (Z > B.value) {
                                if (B.value = Z, B.entries = Y, G) G()
                            }
                        }
                    })
                },
                X = C$4.observe("layout-shift", J);
            if (X) {
                G = E$4.bindReporter(A, B, Q.reportAllChanges);
                let I = () => {
                    J(X.takeRecords()), G(!0)
                };
                return $$4.onHidden(I), I
            }
            return
        };
    C7Q.onCLS = U$4
});
