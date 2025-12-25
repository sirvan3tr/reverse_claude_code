var TI2 = U((_I2) => {
    Object.defineProperty(_I2, "__esModule", {
        value: !0
    });
    _I2.AsyncMetricStorage = void 0;
    var hK5 = uJ0(),
        gK5 = pJ0(),
        uK5 = cJ0(),
        mK5 = _SA();
    class RI2 extends hK5.MetricStorage {
        _attributesProcessor;
        _aggregationCardinalityLimit;
        _deltaMetricStorage;
        _temporalMetricStorage;
        constructor(A, Q, B, G, Z) {
            super(A);
            this._attributesProcessor = B, this._aggregationCardinalityLimit = Z, this._deltaMetricStorage = new gK5.DeltaMetricProcessor(Q, this._aggregationCardinalityLimit), this._temporalMetricStorage = new uK5.TemporalMetricProcessor(Q, G)
        }
        record(A, Q) {
            let B = new mK5.AttributeHashMap;
            Array.from(A.entries()).forEach(([G, Z]) => {
                B.set(this._attributesProcessor.process(G), Z)
            }), this._deltaMetricStorage.batchCumulate(B, Q)
        }
        collect(A, Q) {
            let B = this._deltaMetricStorage.collect();
            return this._temporalMetricStorage.buildMetrics(A, this._instrumentDescriptor, B, Q)
        }
    }
    _I2.AsyncMetricStorage = RI2
});
