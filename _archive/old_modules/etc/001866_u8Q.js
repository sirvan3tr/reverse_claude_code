var u8Q = U((g8Q) => {
    Object.defineProperty(g8Q, "__esModule", {
        value: !0
    });
    var f8Q = CQ(),
        LCA = NCA(),
        RH4 = CL1(),
        _H4 = $CA(),
        rdA = qCA();
    class h8Q {
        constructor(A) {
            if (this._client = A, this._buckets = new Map, this._bucketsTotalWeight = 0, this._interval = setInterval(() => this._flush(), LCA.DEFAULT_FLUSH_INTERVAL), this._interval.unref) this._interval.unref();
            this._flushShift = Math.floor(Math.random() * LCA.DEFAULT_FLUSH_INTERVAL / 1000), this._forceFlush = !1
        }
        add(A, Q, B, G = "none", Z = {}, Y = f8Q.timestampInSeconds()) {
            let J = Math.floor(Y),
                X = rdA.sanitizeMetricKey(Q),
                I = rdA.sanitizeTags(Z),
                W = rdA.sanitizeUnit(G),
                K = rdA.getBucketKey(A, X, W, I),
                V = this._buckets.get(K),
                H = V && A === LCA.SET_METRIC_TYPE ? V.metric.weight : 0;
            if (V) {
                if (V.metric.add(B), V.timestamp < J) V.timestamp = J
            } else V = {
                metric: new RH4.METRIC_MAP[A](B),
                timestamp: J,
                metricType: A,
                name: X,
                unit: W,
                tags: I
            }, this._buckets.set(K, V);
            let D = typeof B === "string" ? V.metric.weight - H : B;
            if (_H4.updateMetricSummaryOnActiveSpan(A, X, D, W, Z, K), this._bucketsTotalWeight += V.metric.weight, this._bucketsTotalWeight >= LCA.MAX_WEIGHT) this.flush()
        }
        flush() {
            this._forceFlush = !0, this._flush()
        }
        close() {
            this._forceFlush = !0, clearInterval(this._interval), this._flush()
        }
        _flush() {
            if (this._forceFlush) {
                this._forceFlush = !1, this._bucketsTotalWeight = 0, this._captureMetrics(this._buckets), this._buckets.clear();
                return
            }
            let A = Math.floor(f8Q.timestampInSeconds()) - LCA.DEFAULT_FLUSH_INTERVAL / 1000 - this._flushShift,
                Q = new Map;
            for (let [B, G] of this._buckets)
                if (G.timestamp <= A) Q.set(B, G), this._bucketsTotalWeight -= G.metric.weight;
            for (let [B] of Q) this._buckets.delete(B);
            this._captureMetrics(Q)
        }
        _captureMetrics(A) {
            if (A.size > 0 && this._client.captureAggregateMetrics) {
                let Q = Array.from(A).map(([, B]) => B);
                this._client.captureAggregateMetrics(Q)
            }
        }
    }
    g8Q.MetricsAggregator = h8Q
});
