var OZ0 = U((v32) => {
    Object.defineProperty(v32, "__esModule", {
        value: !0
    });
    v32.Semaphore = void 0;
    var U35 = Do();
    class y32 {
        constructor(A = 1) {
            if (A <= 0) throw Error("Capacity must be greater than 0");
            this._capacity = A, this._active = 0, this._waiting = []
        }
        lock(A) {
            return new Promise((Q, B) => {
                this._waiting.push({
                    thunk: A,
                    resolve: Q,
                    reject: B
                }), this.runNext()
            })
        }
        get active() {
            return this._active
        }
        runNext() {
            if (this._waiting.length === 0 || this._active === this._capacity) return;
            (0, U35.default)().timer.setImmediate(() => this.doRunNext())
        }
        doRunNext() {
            if (this._waiting.length === 0 || this._active === this._capacity) return;
            let A = this._waiting.shift();
            if (this._active++, this._active > this._capacity) throw Error("To many thunks active");
            try {
                let Q = A.thunk();
                if (Q instanceof Promise) Q.then((B) => {
                    this._active--, A.resolve(B), this.runNext()
                }, (B) => {
                    this._active--, A.reject(B), this.runNext()
                });
                else this._active--, A.resolve(Q), this.runNext()
            } catch (Q) {
                this._active--, A.reject(Q), this.runNext()
            }
        }
    }
    v32.Semaphore = y32
});
