var BW2 = U((AW2) => {
    Object.defineProperty(AW2, "__esModule", {
        value: !0
    });
    AW2.ObservableRegistry = void 0;
    var tK5 = y9(),
        sI2 = qG1(),
        tI2 = rI2(),
        TSA = fP();
    class eI2 {
        _callbacks = [];
        _batchCallbacks = [];
        addCallback(A, Q) {
            if (this._findCallback(A, Q) >= 0) return;
            this._callbacks.push({
                callback: A,
                instrument: Q
            })
        }
        removeCallback(A, Q) {
            let B = this._findCallback(A, Q);
            if (B < 0) return;
            this._callbacks.splice(B, 1)
        }
        addBatchCallback(A, Q) {
            let B = new Set(Q.filter(sI2.isObservableInstrument));
            if (B.size === 0) {
                tK5.diag.error("BatchObservableCallback is not associated with valid instruments", Q);
                return
            }
            if (this._findBatchCallback(A, B) >= 0) return;
            this._batchCallbacks.push({
                callback: A,
                instruments: B
            })
        }
        removeBatchCallback(A, Q) {
            let B = new Set(Q.filter(sI2.isObservableInstrument)),
                G = this._findBatchCallback(A, B);
            if (G < 0) return;
            this._batchCallbacks.splice(G, 1)
        }
        async observe(A, Q) {
            let B = this._observeCallbacks(A, Q),
                G = this._observeBatchCallbacks(A, Q);
            return (await (0, TSA.PromiseAllSettled)([...B, ...G])).filter(TSA.isPromiseAllSettledRejectionResult).map((J) => J.reason)
        }
        _observeCallbacks(A, Q) {
            return this._callbacks.map(async ({
                callback: B,
                instrument: G
            }) => {
                let Z = new tI2.ObservableResultImpl(G._descriptor.name, G._descriptor.valueType),
                    Y = Promise.resolve(B(Z));
                if (Q != null) Y = (0, TSA.callWithTimeout)(Y, Q);
                await Y, G._metricStorages.forEach((J) => {
                    J.record(Z._buffer, A)
                })
            })
        }
        _observeBatchCallbacks(A, Q) {
            return this._batchCallbacks.map(async ({
                callback: B,
                instruments: G
            }) => {
                let Z = new tI2.BatchObservableResultImpl,
                    Y = Promise.resolve(B(Z));
                if (Q != null) Y = (0, TSA.callWithTimeout)(Y, Q);
                await Y, G.forEach((J) => {
                    let X = Z._buffer.get(J);
                    if (X == null) return;
                    J._metricStorages.forEach((I) => {
                        I.record(X, A)
                    })
                })
            })
        }
        _findCallback(A, Q) {
            return this._callbacks.findIndex((B) => {
                return B.callback === A && B.instrument === Q
            })
        }
        _findBatchCallback(A, Q) {
            return this._batchCallbacks.findIndex((B) => {
                return B.callback === A && (0, TSA.setEquals)(B.instruments, Q)
            })
        }
    }
    AW2.ObservableRegistry = eI2
});
