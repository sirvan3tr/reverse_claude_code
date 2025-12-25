var MJ2 = U((LJ2) => {
    Object.defineProperty(LJ2, "__esModule", {
        value: !0
    });
    LJ2.HistogramAggregator = LJ2.HistogramAccumulation = void 0;
    var DW5 = tKA(),
        USA = bo(),
        FW5 = fP();

    function EW5(A) {
        let Q = A.map(() => 0);
        return Q.push(0), {
            buckets: {
                boundaries: A,
                counts: Q
            },
            sum: 0,
            count: 0,
            hasMinMax: !1,
            min: 1 / 0,
            max: -1 / 0
        }
    }
    class wSA {
        startTime;
        _boundaries;
        _recordMinMax;
        _current;
        constructor(A, Q, B = !0, G = EW5(Q)) {
            this.startTime = A, this._boundaries = Q, this._recordMinMax = B, this._current = G
        }
        record(A) {
            if (Number.isNaN(A)) return;
            if (this._current.count += 1, this._current.sum += A, this._recordMinMax) this._current.min = Math.min(A, this._current.min), this._current.max = Math.max(A, this._current.max), this._current.hasMinMax = !0;
            let Q = (0, FW5.binarySearchUB)(this._boundaries, A);
            this._current.buckets.counts[Q] += 1
        }
        setStartTime(A) {
            this.startTime = A
        }
        toPointValue() {
            return this._current
        }
    }
    LJ2.HistogramAccumulation = wSA;
    class NJ2 {
        _boundaries;
        _recordMinMax;
        kind = DW5.AggregatorKind.HISTOGRAM;
        constructor(A, Q) {
            this._boundaries = A, this._recordMinMax = Q
        }
        createAccumulation(A) {
            return new wSA(A, this._boundaries, this._recordMinMax)
        }
        merge(A, Q) {
            let B = A.toPointValue(),
                G = Q.toPointValue(),
                Z = B.buckets.counts,
                Y = G.buckets.counts,
                J = Array(Z.length);
            for (let W = 0; W < Z.length; W++) J[W] = Z[W] + Y[W];
            let X = 1 / 0,
                I = -1 / 0;
            if (this._recordMinMax) {
                if (B.hasMinMax && G.hasMinMax) X = Math.min(B.min, G.min), I = Math.max(B.max, G.max);
                else if (B.hasMinMax) X = B.min, I = B.max;
                else if (G.hasMinMax) X = G.min, I = G.max
            }
            return new wSA(A.startTime, B.buckets.boundaries, this._recordMinMax, {
                buckets: {
                    boundaries: B.buckets.boundaries,
                    counts: J
                },
                count: B.count + G.count,
                sum: B.sum + G.sum,
                hasMinMax: this._recordMinMax && (B.hasMinMax || G.hasMinMax),
                min: X,
                max: I
            })
        }
        diff(A, Q) {
            let B = A.toPointValue(),
                G = Q.toPointValue(),
                Z = B.buckets.counts,
                Y = G.buckets.counts,
                J = Array(Z.length);
            for (let X = 0; X < Z.length; X++) J[X] = Y[X] - Z[X];
            return new wSA(Q.startTime, B.buckets.boundaries, this._recordMinMax, {
                buckets: {
                    boundaries: B.buckets.boundaries,
                    counts: J
                },
                count: G.count - B.count,
                sum: G.sum - B.sum,
                hasMinMax: !1,
                min: 1 / 0,
                max: -1 / 0
            })
        }
        toMetricData(A, Q, B, G) {
            return {
                descriptor: A,
                aggregationTemporality: Q,
                dataPointType: USA.DataPointType.HISTOGRAM,
                dataPoints: B.map(([Z, Y]) => {
                    let J = Y.toPointValue(),
                        X = A.type === USA.InstrumentType.GAUGE || A.type === USA.InstrumentType.UP_DOWN_COUNTER || A.type === USA.InstrumentType.OBSERVABLE_GAUGE || A.type === USA.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER;
                    return {
                        attributes: Z,
                        startTime: Y.startTime,
                        endTime: G,
                        value: {
                            min: J.hasMinMax ? J.min : void 0,
                            max: J.hasMinMax ? J.max : void 0,
                            sum: !X ? J.sum : void 0,
                            buckets: J.buckets,
                            count: J.count
                        }
                    }
                })
            }
        }
    }
    LJ2.HistogramAggregator = NJ2
});
