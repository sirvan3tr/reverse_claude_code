var Id1 = U((VAB) => {
    Object.defineProperty(VAB, "__esModule", {
        value: !0
    });
    VAB.createNoopMeter = VAB.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = VAB.NOOP_OBSERVABLE_GAUGE_METRIC = VAB.NOOP_OBSERVABLE_COUNTER_METRIC = VAB.NOOP_UP_DOWN_COUNTER_METRIC = VAB.NOOP_HISTOGRAM_METRIC = VAB.NOOP_GAUGE_METRIC = VAB.NOOP_COUNTER_METRIC = VAB.NOOP_METER = VAB.NoopObservableUpDownCounterMetric = VAB.NoopObservableGaugeMetric = VAB.NoopObservableCounterMetric = VAB.NoopObservableMetric = VAB.NoopHistogramMetric = VAB.NoopGaugeMetric = VAB.NoopUpDownCounterMetric = VAB.NoopCounterMetric = VAB.NoopMetric = VAB.NoopMeter = void 0;
    class Ad1 {
        constructor() {}
        createGauge(A, Q) {
            return VAB.NOOP_GAUGE_METRIC
        }
        createHistogram(A, Q) {
            return VAB.NOOP_HISTOGRAM_METRIC
        }
        createCounter(A, Q) {
            return VAB.NOOP_COUNTER_METRIC
        }
        createUpDownCounter(A, Q) {
            return VAB.NOOP_UP_DOWN_COUNTER_METRIC
        }
        createObservableGauge(A, Q) {
            return VAB.NOOP_OBSERVABLE_GAUGE_METRIC
        }
        createObservableCounter(A, Q) {
            return VAB.NOOP_OBSERVABLE_COUNTER_METRIC
        }
        createObservableUpDownCounter(A, Q) {
            return VAB.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC
        }
        addBatchObservableCallback(A, Q) {}
        removeBatchObservableCallback(A) {}
    }
    VAB.NoopMeter = Ad1;
    class uZA {}
    VAB.NoopMetric = uZA;
    class Qd1 extends uZA {
        add(A, Q) {}
    }
    VAB.NoopCounterMetric = Qd1;
    class Bd1 extends uZA {
        add(A, Q) {}
    }
    VAB.NoopUpDownCounterMetric = Bd1;
    class Gd1 extends uZA {
        record(A, Q) {}
    }
    VAB.NoopGaugeMetric = Gd1;
    class Zd1 extends uZA {
        record(A, Q) {}
    }
    VAB.NoopHistogramMetric = Zd1;
    class oqA {
        addCallback(A) {}
        removeCallback(A) {}
    }
    VAB.NoopObservableMetric = oqA;
    class Yd1 extends oqA {}
    VAB.NoopObservableCounterMetric = Yd1;
    class Jd1 extends oqA {}
    VAB.NoopObservableGaugeMetric = Jd1;
    class Xd1 extends oqA {}
    VAB.NoopObservableUpDownCounterMetric = Xd1;
    VAB.NOOP_METER = new Ad1;
    VAB.NOOP_COUNTER_METRIC = new Qd1;
    VAB.NOOP_GAUGE_METRIC = new Gd1;
    VAB.NOOP_HISTOGRAM_METRIC = new Zd1;
    VAB.NOOP_UP_DOWN_COUNTER_METRIC = new Bd1;
    VAB.NOOP_OBSERVABLE_COUNTER_METRIC = new Yd1;
    VAB.NOOP_OBSERVABLE_GAUGE_METRIC = new Jd1;
    VAB.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = new Xd1;

    function ES8() {
        return VAB.NOOP_METER
    }
    VAB.createNoopMeter = ES8
});
