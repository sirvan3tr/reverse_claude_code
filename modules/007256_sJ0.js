var sJ0 = U((WK2) => {
    Object.defineProperty(WK2, "__esModule", {
        value: !0
    });
    WK2.createBoundedQueueExportPromiseHandler = void 0;
    class IK2 {
        _concurrencyLimit;
        _sendingPromises = [];
        constructor(A) {
            this._concurrencyLimit = A
        }
        pushPromise(A) {
            if (this.hasReachedLimit()) throw Error("Concurrency Limit reached");
            this._sendingPromises.push(A);
            let Q = () => {
                let B = this._sendingPromises.indexOf(A);
                this._sendingPromises.splice(B, 1)
            };
            A.then(Q, Q)
        }
        hasReachedLimit() {
            return this._sendingPromises.length >= this._concurrencyLimit
        }
        async awaitAll() {
            await Promise.all(this._sendingPromises)
        }
    }

    function tV5(A) {
        return new IK2(A.concurrencyLimit)
    }
    WK2.createBoundedQueueExportPromiseHandler = tV5
});
