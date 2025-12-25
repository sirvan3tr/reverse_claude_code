var JL1 = U(($8Q) => {
    Object.defineProperty($8Q, "__esModule", {
        value: !0
    });
    var oK4 = CQ(),
        rK4 = vO();
    class C8Q {
        constructor(A, Q) {
            if (this._client = A, this.flushTimeout = 60, this._pendingAggregates = {}, this._isEnabled = !0, this._intervalId = setInterval(() => this.flush(), this.flushTimeout * 1000), this._intervalId.unref) this._intervalId.unref();
            this._sessionAttrs = Q
        }
        flush() {
            let A = this.getSessionAggregates();
            if (A.aggregates.length === 0) return;
            this._pendingAggregates = {}, this._client.sendSession(A)
        }
        getSessionAggregates() {
            let A = Object.keys(this._pendingAggregates).map((B) => {
                    return this._pendingAggregates[parseInt(B)]
                }),
                Q = {
                    attrs: this._sessionAttrs,
                    aggregates: A
                };
            return oK4.dropUndefinedKeys(Q)
        }
        close() {
            clearInterval(this._intervalId), this._isEnabled = !1, this.flush()
        }
        incrementSessionStatusCount() {
            if (!this._isEnabled) return;
            let A = rK4.getCurrentScope(),
                Q = A.getRequestSession();
            if (Q && Q.status) this._incrementSessionStatusCount(Q.status, new Date), A.setRequestSession(void 0)
        }
        _incrementSessionStatusCount(A, Q) {
            let B = new Date(Q).setSeconds(0, 0);
            this._pendingAggregates[B] = this._pendingAggregates[B] || {};
            let G = this._pendingAggregates[B];
            if (!G.started) G.started = new Date(B).toISOString();
            switch (A) {
                case "errored":
                    return G.errored = (G.errored || 0) + 1, G.errored;
                case "ok":
                    return G.exited = (G.exited || 0) + 1, G.exited;
                default:
                    return G.crashed = (G.crashed || 0) + 1, G.crashed
            }
        }
    }
    $8Q.SessionFlusher = C8Q
});
