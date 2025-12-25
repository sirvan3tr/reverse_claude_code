var bo = U((FJ2) => {
    Object.defineProperty(FJ2, "__esModule", {
        value: !0
    });
    FJ2.DataPointType = FJ2.InstrumentType = void 0;
    var pI5;
    (function(A) {
        A.COUNTER = "COUNTER", A.GAUGE = "GAUGE", A.HISTOGRAM = "HISTOGRAM", A.UP_DOWN_COUNTER = "UP_DOWN_COUNTER", A.OBSERVABLE_COUNTER = "OBSERVABLE_COUNTER", A.OBSERVABLE_GAUGE = "OBSERVABLE_GAUGE", A.OBSERVABLE_UP_DOWN_COUNTER = "OBSERVABLE_UP_DOWN_COUNTER"
    })(pI5 = FJ2.InstrumentType || (FJ2.InstrumentType = {}));
    var cI5;
    (function(A) {
        A[A.HISTOGRAM = 0] = "HISTOGRAM", A[A.EXPONENTIAL_HISTOGRAM = 1] = "EXPONENTIAL_HISTOGRAM", A[A.GAUGE = 2] = "GAUGE", A[A.SUM = 3] = "SUM"
    })(cI5 = FJ2.DataPointType || (FJ2.DataPointType = {}))
});
