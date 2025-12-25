var VX2 = U((WX2) => {
    Object.defineProperty(WX2, "__esModule", {
        value: !0
    });
    WX2.SumAggregator = WX2.SumAccumulation = void 0;
    var cW5 = tKA(),
        lW5 = bo();
    class i2A {
        startTime;
        monotonic;
        _current;
        reset;
        constructor(A, Q, B = 0, G = !1) {
            this.startTime = A, this.monotonic = Q, this._current = B, this.reset = G
        }
        record(A) {
            if (this.monotonic && A < 0) return;
            this._current += A
        }
        setStartTime(A) {
            this.startTime = A
        }
        toPointValue() {
            return this._current
        }
    }
    WX2.SumAccumulation = i2A;
    class IX2 {
        monotonic;
        kind = cW5.AggregatorKind.SUM;
        constructor(A) {
            this.monotonic = A
        }
        createAccumulation(A) {
            return new i2A(A, this.monotonic)
        }
        merge(A, Q) {
            let B = A.toPointValue(),
                G = Q.toPointValue();
            if (Q.reset) return new i2A(Q.startTime, this.monotonic, G, Q.reset);
            return new i2A(A.startTime, this.monotonic, B + G)
        }
        diff(A, Q) {
            let B = A.toPointValue(),
                G = Q.toPointValue();
            if (this.monotonic && B > G) return new i2A(Q.startTime, this.monotonic, G, !0);
            return new i2A(Q.startTime, this.monotonic, G - B)
        }
        toMetricData(A, Q, B, G) {
            return {
                descriptor: A,
                aggregationTemporality: Q,
                dataPointType: lW5.DataPointType.SUM,
                dataPoints: B.map(([Z, Y]) => {
                    return {
                        attributes: Z,
                        startTime: Y.startTime,
                        endTime: G,
                        value: Y.toPointValue()
                    }
                }),
                isMonotonic: this.monotonic
            }
        }
    }
    WX2.SumAggregator = IX2
});
