var b7B = U((v7B) => {
    Object.defineProperty(v7B, "__esModule", {
        value: !0
    });
    v7B.Deferred = void 0;
    class y7B {
        _promise;
        _resolve;
        _reject;
        constructor() {
            this._promise = new Promise((A, Q) => {
                this._resolve = A, this._reject = Q
            })
        }
        get promise() {
            return this._promise
        }
        resolve(A) {
            this._resolve(A)
        }
        reject(A) {
            this._reject(A)
        }
    }
    v7B.Deferred = y7B
});
