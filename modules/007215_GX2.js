var GX2 = U((QX2) => {
    Object.defineProperty(QX2, "__esModule", {
        value: !0
    });
    QX2.ExponentialHistogramAggregator = QX2.ExponentialHistogramAccumulation = void 0;
    var kW5 = tKA(),
        qSA = bo(),
        bW5 = y9(),
        tJ2 = jJ2(),
        eJ2 = sJ2(),
        fW5 = DG1();
    class QVA {
        low;
        high;
        static combine(A, Q) {
            return new QVA(Math.min(A.low, Q.low), Math.max(A.high, Q.high))
        }
        constructor(A, Q) {
            this.low = A, this.high = Q
        }
    }
    var hW5 = 20,
        gW5 = 160,
        xJ0 = 2;
    class EG1 {
        startTime;
        _maxSize;
        _recordMinMax;
        _sum;
        _count;
        _zeroCount;
        _min;
        _max;
        _positive;
        _negative;
        _mapping;
        constructor(A, Q = gW5, B = !0, G = 0, Z = 0, Y = 0, J = Number.POSITIVE_INFINITY, X = Number.NEGATIVE_INFINITY, I = new tJ2.Buckets, W = new tJ2.Buckets, K = (0, eJ2.getMapping)(hW5)) {
            if (this.startTime = A, this._maxSize = Q, this._recordMinMax = B, this._sum = G, this._count = Z, this._zeroCount = Y, this._min = J, this._max = X, this._positive = I, this._negative = W, this._mapping = K, this._maxSize < xJ0) bW5.diag.warn(`Exponential Histogram Max Size set to ${this._maxSize},                 changing to the minimum size of: ${xJ0}`), this._maxSize = xJ0
        }
        record(A) {
            this.updateByIncrement(A, 1)
        }
        setStartTime(A) {
            this.startTime = A
        }
        toPointValue() {
            return {
                hasMinMax: this._recordMinMax,
                min: this.min,
                max: this.max,
                sum: this.sum,
                positive: {
                    offset: this.positive.offset,
                    bucketCounts: this.positive.counts()
                },
                negative: {
                    offset: this.negative.offset,
                    bucketCounts: this.negative.counts()
                },
                count: this.count,
                scale: this.scale,
                zeroCount: this.zeroCount
            }
        }
        get sum() {
            return this._sum
        }
        get min() {
            return this._min
        }
        get max() {
            return this._max
        }
        get count() {
            return this._count
        }
        get zeroCount() {
            return this._zeroCount
        }
        get scale() {
            if (this._count === this._zeroCount) return 0;
            return this._mapping.scale
        }
        get positive() {
            return this._positive
        }
        get negative() {
            return this._negative
        }
        updateByIncrement(A, Q) {
            if (Number.isNaN(A)) return;
            if (A > this._max) this._max = A;
            if (A < this._min) this._min = A;
            if (this._count += Q, A === 0) {
                this._zeroCount += Q;
                return
            }
            if (this._sum += A * Q, A > 0) this._updateBuckets(this._positive, A, Q);
            else this._updateBuckets(this._negative, -A, Q)
        }
        merge(A) {
            if (this._count === 0) this._min = A.min, this._max = A.max;
            else if (A.count !== 0) {
                if (A.min < this.min) this._min = A.min;
                if (A.max > this.max) this._max = A.max
            }
            this.startTime = A.startTime, this._sum += A.sum, this._count += A.count, this._zeroCount += A.zeroCount;
            let Q = this._minScale(A);
            this._downscale(this.scale - Q), this._mergeBuckets(this.positive, A, A.positive, Q), this._mergeBuckets(this.negative, A, A.negative, Q)
        }
        diff(A) {
            this._min = 1 / 0, this._max = -1 / 0, this._sum -= A.sum, this._count -= A.count, this._zeroCount -= A.zeroCount;
            let Q = this._minScale(A);
            this._downscale(this.scale - Q), this._diffBuckets(this.positive, A, A.positive, Q), this._diffBuckets(this.negative, A, A.negative, Q)
        }
        clone() {
            return new EG1(this.startTime, this._maxSize, this._recordMinMax, this._sum, this._count, this._zeroCount, this._min, this._max, this.positive.clone(), this.negative.clone(), this._mapping)
        }
        _updateBuckets(A, Q, B) {
            let G = this._mapping.mapToIndex(Q),
                Z = !1,
                Y = 0,
                J = 0;
            if (A.length === 0) A.indexStart = G, A.indexEnd = A.indexStart, A.indexBase = A.indexStart;
            else if (G < A.indexStart && A.indexEnd - G >= this._maxSize) Z = !0, J = G, Y = A.indexEnd;
            else if (G > A.indexEnd && G - A.indexStart >= this._maxSize) Z = !0, J = A.indexStart, Y = G;
            if (Z) {
                let X = this._changeScale(Y, J);
                this._downscale(X), G = this._mapping.mapToIndex(Q)
            }
            this._incrementIndexBy(A, G, B)
        }
        _incrementIndexBy(A, Q, B) {
            if (B === 0) return;
            if (A.length === 0) A.indexStart = A.indexEnd = A.indexBase = Q;
            if (Q < A.indexStart) {
                let Z = A.indexEnd - Q;
                if (Z >= A.backing.length) this._grow(A, Z + 1);
                A.indexStart = Q
            } else if (Q > A.indexEnd) {
                let Z = Q - A.indexStart;
                if (Z >= A.backing.length) this._grow(A, Z + 1);
                A.indexEnd = Q
            }
            let G = Q - A.indexBase;
            if (G < 0) G += A.backing.length;
            A.incrementBucket(G, B)
        }
        _grow(A, Q) {
            let B = A.backing.length,
                G = A.indexBase - A.indexStart,
                Z = B - G,
                Y = (0, fW5.nextGreaterSquare)(Q);
            if (Y > this._maxSize) Y = this._maxSize;
            let J = Y - G;
            A.backing.growTo(Y, Z, J)
        }
        _changeScale(A, Q) {
            let B = 0;
            while (A - Q >= this._maxSize) A >>= 1, Q >>= 1, B++;
            return B
        }
        _downscale(A) {
            if (A === 0) return;
            if (A < 0) throw Error(`impossible change of scale: ${this.scale}`);
            let Q = this._mapping.scale - A;
            this._positive.downscale(A), this._negative.downscale(A), this._mapping = (0, eJ2.getMapping)(Q)
        }
        _minScale(A) {
            let Q = Math.min(this.scale, A.scale),
                B = QVA.combine(this._highLowAtScale(this.positive, this.scale, Q), this._highLowAtScale(A.positive, A.scale, Q)),
                G = QVA.combine(this._highLowAtScale(this.negative, this.scale, Q), this._highLowAtScale(A.negative, A.scale, Q));
            return Math.min(Q - this._changeScale(B.high, B.low), Q - this._changeScale(G.high, G.low))
        }
        _highLowAtScale(A, Q, B) {
            if (A.length === 0) return new QVA(0, -1);
            let G = Q - B;
            return new QVA(A.indexStart >> G, A.indexEnd >> G)
        }
        _mergeBuckets(A, Q, B, G) {
            let Z = B.offset,
                Y = Q.scale - G;
            for (let J = 0; J < B.length; J++) this._incrementIndexBy(A, Z + J >> Y, B.at(J))
        }
        _diffBuckets(A, Q, B, G) {
            let Z = B.offset,
                Y = Q.scale - G;
            for (let J = 0; J < B.length; J++) {
                let I = (Z + J >> Y) - A.indexBase;
                if (I < 0) I += A.backing.length;
                A.decrementBucket(I, B.at(J))
            }
            A.trim()
        }
    }
    QX2.ExponentialHistogramAccumulation = EG1;
    class AX2 {
        _maxSize;
        _recordMinMax;
        kind = kW5.AggregatorKind.EXPONENTIAL_HISTOGRAM;
        constructor(A, Q) {
            this._maxSize = A, this._recordMinMax = Q
        }
        createAccumulation(A) {
            return new EG1(A, this._maxSize, this._recordMinMax)
        }
        merge(A, Q) {
            let B = Q.clone();
            return B.merge(A), B
        }
        diff(A, Q) {
            let B = Q.clone();
            return B.diff(A), B
        }
        toMetricData(A, Q, B, G) {
            return {
                descriptor: A,
                aggregationTemporality: Q,
                dataPointType: qSA.DataPointType.EXPONENTIAL_HISTOGRAM,
                dataPoints: B.map(([Z, Y]) => {
                    let J = Y.toPointValue(),
                        X = A.type === qSA.InstrumentType.GAUGE || A.type === qSA.InstrumentType.UP_DOWN_COUNTER || A.type === qSA.InstrumentType.OBSERVABLE_GAUGE || A.type === qSA.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER;
                    return {
                        attributes: Z,
                        startTime: Y.startTime,
                        endTime: G,
                        value: {
                            min: J.hasMinMax ? J.min : void 0,
                            max: J.hasMinMax ? J.max : void 0,
                            sum: !X ? J.sum : void 0,
                            positive: {
                                offset: J.positive.offset,
                                bucketCounts: J.positive.bucketCounts
                            },
                            negative: {
                                offset: J.negative.offset,
                                bucketCounts: J.negative.bucketCounts
                            },
                            count: J.count,
                            scale: J.scale,
                            zeroCount: J.zeroCount
                        }
                    }
                })
            }
        }
    }
    QX2.ExponentialHistogramAggregator = AX2
});
