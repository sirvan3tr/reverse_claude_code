var MSA = U((MX2) => {
    Object.defineProperty(MX2, "__esModule", {
        value: !0
    });
    MX2.toAggregation = MX2.AggregationType = void 0;
    var a2A = LX2(),
        o2A;
    (function(A) {
        A[A.DEFAULT = 0] = "DEFAULT", A[A.DROP = 1] = "DROP", A[A.SUM = 2] = "SUM", A[A.LAST_VALUE = 3] = "LAST_VALUE", A[A.EXPLICIT_BUCKET_HISTOGRAM = 4] = "EXPLICIT_BUCKET_HISTOGRAM", A[A.EXPONENTIAL_HISTOGRAM = 5] = "EXPONENTIAL_HISTOGRAM"
    })(o2A = MX2.AggregationType || (MX2.AggregationType = {}));

    function ZK5(A) {
        switch (A.type) {
            case o2A.DEFAULT:
                return a2A.DEFAULT_AGGREGATION;
            case o2A.DROP:
                return a2A.DROP_AGGREGATION;
            case o2A.SUM:
                return a2A.SUM_AGGREGATION;
            case o2A.LAST_VALUE:
                return a2A.LAST_VALUE_AGGREGATION;
            case o2A.EXPONENTIAL_HISTOGRAM: {
                let Q = A;
                return new a2A.ExponentialHistogramAggregation(Q.options?.maxSize, Q.options?.recordMinMax)
            }
            case o2A.EXPLICIT_BUCKET_HISTOGRAM: {
                let Q = A;
                if (Q.options == null) return a2A.HISTOGRAM_AGGREGATION;
                else return new a2A.ExplicitBucketHistogramAggregation(Q.options?.boundaries, Q.options?.recordMinMax)
            }
            default:
                throw Error("Unsupported Aggregation")
        }
    }
    MX2.toAggregation = ZK5
});
