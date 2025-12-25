var fJ0 = U((xX2) => {
    Object.defineProperty(xX2, "__esModule", {
        value: !0
    });
    xX2.MetricReader = void 0;
    var TX2 = y9(),
        UG1 = fP(),
        PX2 = bJ0();
    class SX2 {
        _shutdown = !1;
        _metricProducers;
        _sdkMetricProducer;
        _aggregationTemporalitySelector;
        _aggregationSelector;
        _cardinalitySelector;
        constructor(A) {
            this._aggregationSelector = A?.aggregationSelector ?? PX2.DEFAULT_AGGREGATION_SELECTOR, this._aggregationTemporalitySelector = A?.aggregationTemporalitySelector ?? PX2.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR, this._metricProducers = A?.metricProducers ?? [], this._cardinalitySelector = A?.cardinalitySelector
        }
        setMetricProducer(A) {
            if (this._sdkMetricProducer) throw Error("MetricReader can not be bound to a MeterProvider again.");
            this._sdkMetricProducer = A, this.onInitialized()
        }
        selectAggregation(A) {
            return this._aggregationSelector(A)
        }
        selectAggregationTemporality(A) {
            return this._aggregationTemporalitySelector(A)
        }
        selectCardinalityLimit(A) {
            return this._cardinalitySelector ? this._cardinalitySelector(A) : 2000
        }
        onInitialized() {}
        async collect(A) {
            if (this._sdkMetricProducer === void 0) throw Error("MetricReader is not bound to a MetricProducer");
            if (this._shutdown) throw Error("MetricReader is shutdown");
            let [Q, ...B] = await Promise.all([this._sdkMetricProducer.collect({
                timeoutMillis: A?.timeoutMillis
            }), ...this._metricProducers.map((J) => J.collect({
                timeoutMillis: A?.timeoutMillis
            }))]), G = Q.errors.concat((0, UG1.FlatMap)(B, (J) => J.errors)), Z = Q.resourceMetrics.resource, Y = Q.resourceMetrics.scopeMetrics.concat((0, UG1.FlatMap)(B, (J) => J.resourceMetrics.scopeMetrics));
            return {
                resourceMetrics: {
                    resource: Z,
                    scopeMetrics: Y
                },
                errors: G
            }
        }
        async shutdown(A) {
            if (this._shutdown) {
                TX2.diag.error("Cannot call shutdown twice.");
                return
            }
            if (A?.timeoutMillis == null) await this.onShutdown();
            else await (0, UG1.callWithTimeout)(this.onShutdown(), A.timeoutMillis);
            this._shutdown = !0
        }
        async forceFlush(A) {
            if (this._shutdown) {
                TX2.diag.warn("Cannot forceFlush on already shutdown MetricReader.");
                return
            }
            if (A?.timeoutMillis == null) {
                await this.onForceFlush();
                return
            }
            await (0, UG1.callWithTimeout)(this.onForceFlush(), A.timeoutMillis)
        }
    }
    xX2.MetricReader = SX2
});
