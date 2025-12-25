var Z5Q = U((G5Q) => {
    Object.defineProperty(G5Q, "__esModule", {
        value: !0
    });
    var A5Q = Xh(),
        UF4 = e3Q(),
        Q5Q = "MetricsAggregator",
        wF4 = () => {
            return {
                name: Q5Q,
                setupOnce() {},
                setup(A) {
                    A.metricsAggregator = new UF4.BrowserMetricsAggregator(A)
                }
            }
        },
        B5Q = A5Q.defineIntegration(wF4),
        qF4 = A5Q.convertIntegrationFnToClass(Q5Q, B5Q);
    G5Q.MetricsAggregator = qF4;
    G5Q.metricsAggregatorIntegration = B5Q
});
