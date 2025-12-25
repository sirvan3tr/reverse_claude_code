var FI2 = U((HI2) => {
    Object.defineProperty(HI2, "__esModule", {
        value: !0
    });
    HI2.Meter = void 0;
    var r2A = RSA(),
        s2A = qG1(),
        t2A = bo();
    class VI2 {
        _meterSharedState;
        constructor(A) {
            this._meterSharedState = A
        }
        createGauge(A, Q) {
            let B = (0, r2A.createInstrumentDescriptor)(A, t2A.InstrumentType.GAUGE, Q),
                G = this._meterSharedState.registerMetricStorage(B);
            return new s2A.GaugeInstrument(G, B)
        }
        createHistogram(A, Q) {
            let B = (0, r2A.createInstrumentDescriptor)(A, t2A.InstrumentType.HISTOGRAM, Q),
                G = this._meterSharedState.registerMetricStorage(B);
            return new s2A.HistogramInstrument(G, B)
        }
        createCounter(A, Q) {
            let B = (0, r2A.createInstrumentDescriptor)(A, t2A.InstrumentType.COUNTER, Q),
                G = this._meterSharedState.registerMetricStorage(B);
            return new s2A.CounterInstrument(G, B)
        }
        createUpDownCounter(A, Q) {
            let B = (0, r2A.createInstrumentDescriptor)(A, t2A.InstrumentType.UP_DOWN_COUNTER, Q),
                G = this._meterSharedState.registerMetricStorage(B);
            return new s2A.UpDownCounterInstrument(G, B)
        }
        createObservableGauge(A, Q) {
            let B = (0, r2A.createInstrumentDescriptor)(A, t2A.InstrumentType.OBSERVABLE_GAUGE, Q),
                G = this._meterSharedState.registerAsyncMetricStorage(B);
            return new s2A.ObservableGaugeInstrument(B, G, this._meterSharedState.observableRegistry)
        }
        createObservableCounter(A, Q) {
            let B = (0, r2A.createInstrumentDescriptor)(A, t2A.InstrumentType.OBSERVABLE_COUNTER, Q),
                G = this._meterSharedState.registerAsyncMetricStorage(B);
            return new s2A.ObservableCounterInstrument(B, G, this._meterSharedState.observableRegistry)
        }
        createObservableUpDownCounter(A, Q) {
            let B = (0, r2A.createInstrumentDescriptor)(A, t2A.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER, Q),
                G = this._meterSharedState.registerAsyncMetricStorage(B);
            return new s2A.ObservableUpDownCounterInstrument(B, G, this._meterSharedState.observableRegistry)
        }
        addBatchObservableCallback(A, Q) {
            this._meterSharedState.observableRegistry.addBatchCallback(A, Q)
        }
        removeBatchObservableCallback(A, Q) {
            this._meterSharedState.observableRegistry.removeBatchCallback(A, Q)
        }
    }
    HI2.Meter = VI2
});
