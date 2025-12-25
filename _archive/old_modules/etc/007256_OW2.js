var OW2 = U((NW2) => {
    Object.defineProperty(NW2, "__esModule", {
        value: !0
    });
    NW2.MetricCollector = void 0;
    var LV5 = O3();
    class qW2 {
        _sharedState;
        _metricReader;
        constructor(A, Q) {
            this._sharedState = A, this._metricReader = Q
        }
        async collect(A) {
            let Q = (0, LV5.millisToHrTime)(Date.now()),
                B = [],
                G = [],
                Z = Array.from(this._sharedState.meterSharedStates.values()).map(async (Y) => {
                    let J = await Y.collect(this, Q, A);
                    if (J?.scopeMetrics != null) B.push(J.scopeMetrics);
                    if (J?.errors != null) G.push(...J.errors)
                });
            return await Promise.all(Z), {
                resourceMetrics: {
                    resource: this._sharedState.resource,
                    scopeMetrics: B
                },
                errors: G
            }
        }
        async forceFlush(A) {
            await this._metricReader.forceFlush(A)
        }
        async shutdown(A) {
            await this._metricReader.shutdown(A)
        }
        selectAggregationTemporality(A) {
            return this._metricReader.selectAggregationTemporality(A)
        }
        selectAggregation(A) {
            return this._metricReader.selectAggregation(A)
        }
        selectCardinalityLimit(A) {
            return this._metricReader.selectCardinalityLimit?.(A) ?? 2000
        }
    }
    NW2.MetricCollector = qW2
});
