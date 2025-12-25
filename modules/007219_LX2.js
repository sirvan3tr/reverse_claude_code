var LX2 = U((CX2) => {
    Object.defineProperty(CX2, "__esModule", {
        value: !0
    });
    CX2.DEFAULT_AGGREGATION = CX2.EXPONENTIAL_HISTOGRAM_AGGREGATION = CX2.HISTOGRAM_AGGREGATION = CX2.LAST_VALUE_AGGREGATION = CX2.SUM_AGGREGATION = CX2.DROP_AGGREGATION = CX2.DefaultAggregation = CX2.ExponentialHistogramAggregation = CX2.ExplicitBucketHistogramAggregation = CX2.HistogramAggregation = CX2.LastValueAggregation = CX2.SumAggregation = CX2.DropAggregation = void 0;
    var oW5 = y9(),
        n2A = zX2(),
        uk = bo();
    class zG1 {
        static DEFAULT_INSTANCE = new n2A.DropAggregator;
        createAggregator(A) {
            return zG1.DEFAULT_INSTANCE
        }
    }
    CX2.DropAggregation = zG1;
    class OSA {
        static MONOTONIC_INSTANCE = new n2A.SumAggregator(!0);
        static NON_MONOTONIC_INSTANCE = new n2A.SumAggregator(!1);
        createAggregator(A) {
            switch (A.type) {
                case uk.InstrumentType.COUNTER:
                case uk.InstrumentType.OBSERVABLE_COUNTER:
                case uk.InstrumentType.HISTOGRAM:
                    return OSA.MONOTONIC_INSTANCE;
                default:
                    return OSA.NON_MONOTONIC_INSTANCE
            }
        }
    }
    CX2.SumAggregation = OSA;
    class CG1 {
        static DEFAULT_INSTANCE = new n2A.LastValueAggregator;
        createAggregator(A) {
            return CG1.DEFAULT_INSTANCE
        }
    }
    CX2.LastValueAggregation = CG1;
    class $G1 {
        static DEFAULT_INSTANCE = new n2A.HistogramAggregator([0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1000, 2500, 5000, 7500, 1e4], !0);
        createAggregator(A) {
            return $G1.DEFAULT_INSTANCE
        }
    }
    CX2.HistogramAggregation = $G1;
    class yJ0 {
        _recordMinMax;
        _boundaries;
        constructor(A, Q = !0) {
            if (this._recordMinMax = Q, A == null) throw Error("ExplicitBucketHistogramAggregation should be created with explicit boundaries, if a single bucket histogram is required, please pass an empty array");
            A = A.concat(), A = A.sort((Z, Y) => Z - Y);
            let B = A.lastIndexOf(-1 / 0),
                G = A.indexOf(1 / 0);
            if (G === -1) G = void 0;
            this._boundaries = A.slice(B + 1, G)
        }
        createAggregator(A) {
            return new n2A.HistogramAggregator(this._boundaries, this._recordMinMax)
        }
    }
    CX2.ExplicitBucketHistogramAggregation = yJ0;
    class vJ0 {
        _maxSize;
        _recordMinMax;
        constructor(A = 160, Q = !0) {
            this._maxSize = A, this._recordMinMax = Q
        }
        createAggregator(A) {
            return new n2A.ExponentialHistogramAggregator(this._maxSize, this._recordMinMax)
        }
    }
    CX2.ExponentialHistogramAggregation = vJ0;
    class kJ0 {
        _resolve(A) {
            switch (A.type) {
                case uk.InstrumentType.COUNTER:
                case uk.InstrumentType.UP_DOWN_COUNTER:
                case uk.InstrumentType.OBSERVABLE_COUNTER:
                case uk.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER:
                    return CX2.SUM_AGGREGATION;
                case uk.InstrumentType.GAUGE:
                case uk.InstrumentType.OBSERVABLE_GAUGE:
                    return CX2.LAST_VALUE_AGGREGATION;
                case uk.InstrumentType.HISTOGRAM: {
                    if (A.advice.explicitBucketBoundaries) return new yJ0(A.advice.explicitBucketBoundaries);
                    return CX2.HISTOGRAM_AGGREGATION
                }
            }
            return oW5.diag.warn(`Unable to recognize instrument type: ${A.type}`), CX2.DROP_AGGREGATION
        }
        createAggregator(A) {
            return this._resolve(A).createAggregator(A)
        }
    }
    CX2.DefaultAggregation = kJ0;
    CX2.DROP_AGGREGATION = new zG1;
    CX2.SUM_AGGREGATION = new OSA;
    CX2.LAST_VALUE_AGGREGATION = new CG1;
    CX2.HISTOGRAM_AGGREGATION = new $G1;
    CX2.EXPONENTIAL_HISTOGRAM_AGGREGATION = new vJ0;
    CX2.DEFAULT_AGGREGATION = new kJ0
});
