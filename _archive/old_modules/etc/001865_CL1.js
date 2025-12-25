var CL1 = U((b8Q) => {
    Object.defineProperty(b8Q, "__esModule", {
        value: !0
    });
    var odA = NCA(),
        UH4 = qCA();
    class DL1 {
        constructor(A) {
            this._value = A
        }
        get weight() {
            return 1
        }
        add(A) {
            this._value += A
        }
        toString() {
            return `${this._value}`
        }
    }
    class FL1 {
        constructor(A) {
            this._last = A, this._min = A, this._max = A, this._sum = A, this._count = 1
        }
        get weight() {
            return 5
        }
        add(A) {
            if (this._last = A, A < this._min) this._min = A;
            if (A > this._max) this._max = A;
            this._sum += A, this._count++
        }
        toString() {
            return `${this._last}:${this._min}:${this._max}:${this._sum}:${this._count}`
        }
    }
    class EL1 {
        constructor(A) {
            this._value = [A]
        }
        get weight() {
            return this._value.length
        }
        add(A) {
            this._value.push(A)
        }
        toString() {
            return this._value.join(":")
        }
    }
    class zL1 {
        constructor(A) {
            this.first = A, this._value = new Set([A])
        }
        get weight() {
            return this._value.size
        }
        add(A) {
            this._value.add(A)
        }
        toString() {
            return Array.from(this._value).map((A) => typeof A === "string" ? UH4.simpleHash(A) : A).join(":")
        }
    }
    var wH4 = {
        [odA.COUNTER_METRIC_TYPE]: DL1,
        [odA.GAUGE_METRIC_TYPE]: FL1,
        [odA.DISTRIBUTION_METRIC_TYPE]: EL1,
        [odA.SET_METRIC_TYPE]: zL1
    };
    b8Q.CounterMetric = DL1;
    b8Q.DistributionMetric = EL1;
    b8Q.GaugeMetric = FL1;
    b8Q.METRIC_MAP = wH4;
    b8Q.SetMetric = zL1
});
