var k7Q = U((v7Q) => {
    Object.defineProperty(v7Q, "__esModule", {
        value: !0
    });
    var mL1 = aq(),
        QU4 = x5A(),
        BU4 = FpA(),
        GU4 = TCA(),
        ZU4 = y5A(),
        dL1 = (A) => {
            if (!mL1.WINDOW.document) return;
            if (mL1.WINDOW.document.prerendering) addEventListener("prerenderingchange", () => dL1(A), !0);
            else if (mL1.WINDOW.document.readyState !== "complete") addEventListener("load", () => dL1(A), !0);
            else setTimeout(A, 0)
        },
        YU4 = (A, Q) => {
            Q = Q || {};
            let B = ZU4.initMetric("TTFB"),
                G = QU4.bindReporter(A, B, Q.reportAllChanges);
            dL1(() => {
                let Z = GU4.getNavigationEntry();
                if (Z) {
                    if (B.value = Math.max(Z.responseStart - BU4.getActivationStart(), 0), B.value < 0 || B.value > performance.now()) return;
                    B.entries = [Z], G(!0)
                }
            })
        };
    v7Q.onTTFB = YU4
});
