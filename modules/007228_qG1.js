var qG1 = U((WI2) => {
    Object.defineProperty(WI2, "__esModule", {
        value: !0
    });
    WI2.isObservableInstrument = WI2.ObservableUpDownCounterInstrument = WI2.ObservableGaugeInstrument = WI2.ObservableCounterInstrument = WI2.ObservableInstrument = WI2.HistogramInstrument = WI2.GaugeInstrument = WI2.CounterInstrument = WI2.UpDownCounterInstrument = WI2.SyncInstrument = void 0;
    var BVA = y9(),
        wK5 = O3();
    class GVA {
        _writableMetricStorage;
        _descriptor;
        constructor(A, Q) {
            this._writableMetricStorage = A, this._descriptor = Q
        }
        _record(A, Q = {}, B = BVA.context.active()) {
            if (typeof A !== "number") {
                BVA.diag.warn(`non-number value provided to metric ${this._descriptor.name}: ${A}`);
                return
            }
            if (this._descriptor.valueType === BVA.ValueType.INT && !Number.isInteger(A)) {
                if (BVA.diag.warn(`INT value type cannot accept a floating-point value for ${this._descriptor.name}, ignoring the fractional digits.`), A = Math.trunc(A), !Number.isInteger(A)) return
            }
            this._writableMetricStorage.record(A, Q, B, (0, wK5.millisToHrTime)(Date.now()))
        }
    }
    WI2.SyncInstrument = GVA;
    class BI2 extends GVA {
        add(A, Q, B) {
            this._record(A, Q, B)
        }
    }
    WI2.UpDownCounterInstrument = BI2;
    class GI2 extends GVA {
        add(A, Q, B) {
            if (A < 0) {
                BVA.diag.warn(`negative value provided to counter ${this._descriptor.name}: ${A}`);
                return
            }
            this._record(A, Q, B)
        }
    }
    WI2.CounterInstrument = GI2;
    class ZI2 extends GVA {
        record(A, Q, B) {
            this._record(A, Q, B)
        }
    }
    WI2.GaugeInstrument = ZI2;
    class YI2 extends GVA {
        record(A, Q, B) {
            if (A < 0) {
                BVA.diag.warn(`negative value provided to histogram ${this._descriptor.name}: ${A}`);
                return
            }
            this._record(A, Q, B)
        }
    }
    WI2.HistogramInstrument = YI2;
    class ZVA {
        _observableRegistry;
        _metricStorages;
        _descriptor;
        constructor(A, Q, B) {
            this._observableRegistry = B, this._descriptor = A, this._metricStorages = Q
        }
        addCallback(A) {
            this._observableRegistry.addCallback(A, this)
        }
        removeCallback(A) {
            this._observableRegistry.removeCallback(A, this)
        }
    }
    WI2.ObservableInstrument = ZVA;
    class JI2 extends ZVA {}
    WI2.ObservableCounterInstrument = JI2;
    class XI2 extends ZVA {}
    WI2.ObservableGaugeInstrument = XI2;
    class II2 extends ZVA {}
    WI2.ObservableUpDownCounterInstrument = II2;

    function qK5(A) {
        return A instanceof ZVA
    }
    WI2.isObservableInstrument = qK5
});
