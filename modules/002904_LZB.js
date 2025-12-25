var LZB = U((qZB) => {
    Object.defineProperty(qZB, "__esModule", {
        value: !0
    });
    qZB.Logger = void 0;
    var Ra8 = y9(),
        _a8 = UZB();
    class wZB {
        instrumentationScope;
        _sharedState;
        constructor(A, Q) {
            this.instrumentationScope = A, this._sharedState = Q
        }
        emit(A) {
            let Q = A.context || Ra8.context.active(),
                B = new _a8.LogRecordImpl(this._sharedState, this.instrumentationScope, {
                    context: Q,
                    ...A
                });
            this._sharedState.activeProcessor.onEmit(B, Q), B._makeReadonly()
        }
    }
    qZB.Logger = wZB
});
