var e3Q = U((t3Q) => {
    Object.defineProperty(t3Q, "__esModule", {
        value: !0
    });
    var EF4 = CQ(),
        r3Q = NCA(),
        zF4 = CL1(),
        CF4 = $CA(),
        edA = qCA();
    class s3Q {
        constructor(A) {
            this._client = A, this._buckets = new Map, this._interval = setInterval(() => this.flush(), r3Q.DEFAULT_BROWSER_FLUSH_INTERVAL)
        }
        add(A, Q, B, G = "none", Z = {}, Y = EF4.timestampInSeconds()) {
            let J = Math.floor(Y),
                X = edA.sanitizeMetricKey(Q),
                I = edA.sanitizeTags(Z),
                W = edA.sanitizeUnit(G),
                K = edA.getBucketKey(A, X, W, I),
                V = this._buckets.get(K),
                H = V && A === r3Q.SET_METRIC_TYPE ? V.metric.weight : 0;
            if (V) {
                if (V.metric.add(B), V.timestamp < J) V.timestamp = J
            } else V = {
                metric: new zF4.METRIC_MAP[A](B),
                timestamp: J,
                metricType: A,
                name: X,
                unit: W,
                tags: I
            }, this._buckets.set(K, V);
            let D = typeof B === "string" ? V.metric.weight - H : B;
            CF4.updateMetricSummaryOnActiveSpan(A, X, D, W, Z, K)
        }
        flush() {
            if (this._buckets.size === 0) return;
            if (this._client.captureAggregateMetrics) {
                let A = Array.from(this._buckets).map(([, Q]) => Q);
                this._client.captureAggregateMetrics(A)
            }
            this._buckets.clear()
        }
        close() {
            clearInterval(this._interval), this.flush()
        }
    }
    t3Q.BrowserMetricsAggregator = s3Q
});
