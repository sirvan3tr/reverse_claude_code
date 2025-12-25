var q7Q = U((w7Q) => {
    Object.defineProperty(w7Q, "__esModule", {
        value: !0
    });
    var R$4 = x5A(),
        _$4 = CpA(),
        j$4 = y5A(),
        T$4 = ve(),
        P$4 = v5A(),
        S$4 = (A) => {
            let Q = _$4.getVisibilityWatcher(),
                B = j$4.initMetric("FID"),
                G, Z = (X) => {
                    if (X.startTime < Q.firstHiddenTime) B.value = X.processingStart - X.startTime, B.entries.push(X), G(!0)
                },
                Y = (X) => {
                    X.forEach(Z)
                },
                J = T$4.observe("first-input", Y);
            if (G = R$4.bindReporter(A, B), J) P$4.onHidden(() => {
                Y(J.takeRecords()), J.disconnect()
            }, !0)
        };
    w7Q.onFID = S$4
});
