var y7Q = U((x7Q) => {
    Object.defineProperty(x7Q, "__esModule", {
        value: !0
    });
    var i$4 = aq(),
        n$4 = x5A(),
        a$4 = FpA(),
        o$4 = CpA(),
        r$4 = y5A(),
        s$4 = ve(),
        t$4 = v5A(),
        S7Q = {},
        e$4 = (A) => {
            let Q = o$4.getVisibilityWatcher(),
                B = r$4.initMetric("LCP"),
                G, Z = (J) => {
                    let X = J[J.length - 1];
                    if (X) {
                        let I = Math.max(X.startTime - a$4.getActivationStart(), 0);
                        if (I < Q.firstHiddenTime) B.value = I, B.entries = [X], G()
                    }
                },
                Y = s$4.observe("largest-contentful-paint", Z);
            if (Y) {
                G = n$4.bindReporter(A, B);
                let J = () => {
                    if (!S7Q[B.id]) Z(Y.takeRecords()), Y.disconnect(), S7Q[B.id] = !0, G(!0)
                };
                return ["keydown", "click"].forEach((X) => {
                    if (i$4.WINDOW.document) addEventListener(X, J, {
                        once: !0,
                        capture: !0
                    })
                }), t$4.onHidden(J, !0), J
            }
            return
        };
    x7Q.onLCP = e$4
});
