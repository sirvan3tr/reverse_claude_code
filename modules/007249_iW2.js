var iW2 = U((cW2) => {
    Object.defineProperty(cW2, "__esModule", {
        value: !0
    });
    cW2.MeterProvider = void 0;
    var MG1 = y9(),
        SV5 = lZA(),
        xV5 = wW2(),
        yV5 = OW2(),
        vV5 = dW2();
    class pW2 {
        _sharedState;
        _shutdown = !1;
        constructor(A) {
            if (this._sharedState = new xV5.MeterProviderSharedState(A?.resource ?? (0, SV5.defaultResource)()), A?.views != null && A.views.length > 0)
                for (let Q of A.views) this._sharedState.viewRegistry.addView(new vV5.View(Q));
            if (A?.readers != null && A.readers.length > 0)
                for (let Q of A.readers) {
                    let B = new yV5.MetricCollector(this._sharedState, Q);
                    Q.setMetricProducer(B), this._sharedState.metricCollectors.push(B)
                }
        }
        getMeter(A, Q = "", B = {}) {
            if (this._shutdown) return MG1.diag.warn("A shutdown MeterProvider cannot provide a Meter"), (0, MG1.createNoopMeter)();
            return this._sharedState.getMeterSharedState({
                name: A,
                version: Q,
                schemaUrl: B.schemaUrl
            }).meter
        }
        async shutdown(A) {
            if (this._shutdown) {
                MG1.diag.warn("shutdown may only be called once per MeterProvider");
                return
            }
            this._shutdown = !0, await Promise.all(this._sharedState.metricCollectors.map((Q) => {
                return Q.shutdown(A)
            }))
        }
        async forceFlush(A) {
            if (this._shutdown) {
                MG1.diag.warn("invalid attempt to force flush after MeterProvider shutdown");
                return
            }
            await Promise.all(this._sharedState.metricCollectors.map((Q) => {
                return Q.forceFlush(A)
            }))
        }
    }
    cW2.MeterProvider = pW2
});
