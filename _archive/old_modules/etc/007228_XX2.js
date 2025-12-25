var XX2 = U((YX2) => {
    Object.defineProperty(YX2, "__esModule", {
        value: !0
    });
    YX2.LastValueAggregator = YX2.LastValueAccumulation = void 0;
    var mW5 = tKA(),
        NSA = O3(),
        dW5 = bo();
    class LSA {
        startTime;
        _current;
        sampleTime;
        constructor(A, Q = 0, B = [0, 0]) {
            this.startTime = A, this._current = Q, this.sampleTime = B
        }
        record(A) {
            this._current = A, this.sampleTime = (0, NSA.millisToHrTime)(Date.now())
        }
        setStartTime(A) {
            this.startTime = A
        }
        toPointValue() {
            return this._current
        }
    }
    YX2.LastValueAccumulation = LSA;
    class ZX2 {
        kind = mW5.AggregatorKind.LAST_VALUE;
        createAccumulation(A) {
            return new LSA(A)
        }
        merge(A, Q) {
            let B = (0, NSA.hrTimeToMicroseconds)(Q.sampleTime) >= (0, NSA.hrTimeToMicroseconds)(A.sampleTime) ? Q : A;
            return new LSA(A.startTime, B.toPointValue(), B.sampleTime)
        }
        diff(A, Q) {
            let B = (0, NSA.hrTimeToMicroseconds)(Q.sampleTime) >= (0, NSA.hrTimeToMicroseconds)(A.sampleTime) ? Q : A;
            return new LSA(Q.startTime, B.toPointValue(), B.sampleTime)
        }
        toMetricData(A, Q, B, G) {
            return {
                descriptor: A,
                aggregationTemporality: Q,
                dataPointType: dW5.DataPointType.GAUGE,
                dataPoints: B.map(([Z, Y]) => {
                    return {
                        attributes: Z,
                        startTime: Y.startTime,
                        endTime: G,
                        value: Y.toPointValue()
                    }
                })
            }
        }
    }
    YX2.LastValueAggregator = ZX2
});
