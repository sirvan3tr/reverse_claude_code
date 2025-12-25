var r51 = U((O32) => {
    Object.defineProperty(O32, "__esModule", {
        value: !0
    });
    O32.CancellationTokenSource = O32.CancellationToken = void 0;
    var D35 = Do(),
        F35 = XKA(),
        NZ0 = IKA(),
        o51;
    (function(A) {
        A.None = Object.freeze({
            isCancellationRequested: !1,
            onCancellationRequested: NZ0.Event.None
        }), A.Cancelled = Object.freeze({
            isCancellationRequested: !0,
            onCancellationRequested: NZ0.Event.None
        });

        function Q(B) {
            let G = B;
            return G && (G === A.None || G === A.Cancelled || F35.boolean(G.isCancellationRequested) && !!G.onCancellationRequested)
        }
        A.is = Q
    })(o51 || (O32.CancellationToken = o51 = {}));
    var E35 = Object.freeze(function(A, Q) {
        let B = (0, D35.default)().timer.setTimeout(A.bind(Q), 0);
        return {
            dispose() {
                B.dispose()
            }
        }
    });
    class LZ0 {
        constructor() {
            this._isCancelled = !1
        }
        cancel() {
            if (!this._isCancelled) {
                if (this._isCancelled = !0, this._emitter) this._emitter.fire(void 0), this.dispose()
            }
        }
        get isCancellationRequested() {
            return this._isCancelled
        }
        get onCancellationRequested() {
            if (this._isCancelled) return E35;
            if (!this._emitter) this._emitter = new NZ0.Emitter;
            return this._emitter.event
        }
        dispose() {
            if (this._emitter) this._emitter.dispose(), this._emitter = void 0
        }
    }
    class L32 {
        get token() {
            if (!this._token) this._token = new LZ0;
            return this._token
        }
        cancel() {
            if (!this._token) this._token = o51.Cancelled;
            else this._token.cancel()
        }
        dispose() {
            if (!this._token) this._token = o51.None;
            else if (this._token instanceof LZ0) this._token.dispose()
        }
    }
    O32.CancellationTokenSource = L32
});
