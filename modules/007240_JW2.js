var JW2 = U((ZW2) => {
    Object.defineProperty(ZW2, "__esModule", {
        value: !0
    });
    ZW2.SyncMetricStorage = void 0;
    var eK5 = uJ0(),
        AV5 = pJ0(),
        QV5 = cJ0();
    class GW2 extends eK5.MetricStorage {
        _attributesProcessor;
        _aggregationCardinalityLimit;
        _deltaMetricStorage;
        _temporalMetricStorage;
        constructor(A, Q, B, G, Z) {
            super(A);
            this._attributesProcessor = B, this._aggregationCardinalityLimit = Z, this._deltaMetricStorage = new AV5.DeltaMetricProcessor(Q, this._aggregationCardinalityLimit), this._temporalMetricStorage = new QV5.TemporalMetricProcessor(Q, G)
        }
        record(A, Q, B, G) {
            Q = this._attributesProcessor.process(Q, B), this._deltaMetricStorage.record(A, Q, B, G)
        }
        collect(A, Q) {
            let B = this._deltaMetricStorage.collect();
            return this._temporalMetricStorage.buildMetrics(A, this._instrumentDescriptor, B, Q)
        }
    }
    ZW2.SyncMetricStorage = GW2
});
