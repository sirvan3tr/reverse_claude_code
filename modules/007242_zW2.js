var zW2 = U((FW2) => {
    Object.defineProperty(FW2, "__esModule", {
        value: !0
    });
    FW2.MeterSharedState = void 0;
    var KV5 = RSA(),
        VV5 = FI2(),
        HV5 = fP(),
        DV5 = TI2(),
        FV5 = uI2(),
        EV5 = cI2(),
        zV5 = BW2(),
        CV5 = JW2(),
        $V5 = LG1();
    class DW2 {
        _meterProviderSharedState;
        _instrumentationScope;
        metricStorageRegistry = new FV5.MetricStorageRegistry;
        observableRegistry = new zV5.ObservableRegistry;
        meter;
        constructor(A, Q) {
            this._meterProviderSharedState = A, this._instrumentationScope = Q, this.meter = new VV5.Meter(this)
        }
        registerMetricStorage(A) {
            let Q = this._registerMetricStorage(A, CV5.SyncMetricStorage);
            if (Q.length === 1) return Q[0];
            return new EV5.MultiMetricStorage(Q)
        }
        registerAsyncMetricStorage(A) {
            return this._registerMetricStorage(A, DV5.AsyncMetricStorage)
        }
        async collect(A, Q, B) {
            let G = await this.observableRegistry.observe(Q, B?.timeoutMillis),
                Z = this.metricStorageRegistry.getStorages(A);
            if (Z.length === 0) return null;
            let Y = Z.map((J) => {
                return J.collect(A, Q)
            }).filter(HV5.isNotNullish);
            if (Y.length === 0) return {
                errors: G
            };
            return {
                scopeMetrics: {
                    scope: this._instrumentationScope,
                    metrics: Y
                },
                errors: G
            }
        }
        _registerMetricStorage(A, Q) {
            let G = this._meterProviderSharedState.viewRegistry.findViews(A, this._instrumentationScope).map((Z) => {
                let Y = (0, KV5.createInstrumentDescriptorWithView)(Z, A),
                    J = this.metricStorageRegistry.findOrUpdateCompatibleStorage(Y);
                if (J != null) return J;
                let X = Z.aggregation.createAggregator(Y),
                    I = new Q(Y, X, Z.attributesProcessor, this._meterProviderSharedState.metricCollectors, Z.aggregationCardinalityLimit);
                return this.metricStorageRegistry.register(I), I
            });
            if (G.length === 0) {
                let Y = this._meterProviderSharedState.selectAggregations(A.type).map(([J, X]) => {
                    let I = this.metricStorageRegistry.findOrUpdateCompatibleCollectorStorage(J, A);
                    if (I != null) return I;
                    let W = X.createAggregator(A),
                        K = J.selectCardinalityLimit(A.type),
                        V = new Q(A, W, (0, $V5.createNoopAttributesProcessor)(), [J], K);
                    return this.metricStorageRegistry.registerForCollector(J, V), V
                });
                G = G.concat(Y)
            }
            return G
        }
    }
    FW2.MeterSharedState = DW2
});
