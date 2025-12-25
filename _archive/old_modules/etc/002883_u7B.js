var u7B = U((h7B) => {
    Object.defineProperty(h7B, "__esModule", {
        value: !0
    });
    h7B.BindOnceFuture = void 0;
    var Li8 = b7B();
    class f7B {
        _callback;
        _that;
        _isCalled = !1;
        _deferred = new Li8.Deferred;
        constructor(A, Q) {
            this._callback = A, this._that = Q
        }
        get isCalled() {
            return this._isCalled
        }
        get promise() {
            return this._deferred.promise
        }
        call(...A) {
            if (!this._isCalled) {
                this._isCalled = !0;
                try {
                    Promise.resolve(this._callback.call(this._that, ...A)).then((Q) => this._deferred.resolve(Q), (Q) => this._deferred.reject(Q))
                } catch (Q) {
                    this._deferred.reject(Q)
                }
            }
            return this._deferred.promise
        }
    }
    h7B.BindOnceFuture = f7B
});
