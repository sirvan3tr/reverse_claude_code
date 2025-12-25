var TL2 = U((_L2) => {
    Object.defineProperty(_L2, "__esModule", {
        value: !0
    });
    _L2.MultiSpanProcessor = void 0;
    var YT5 = O3();
    class RL2 {
        _spanProcessors;
        constructor(A) {
            this._spanProcessors = A
        }
        forceFlush() {
            let A = [];
            for (let Q of this._spanProcessors) A.push(Q.forceFlush());
            return new Promise((Q) => {
                Promise.all(A).then(() => {
                    Q()
                }).catch((B) => {
                    (0, YT5.globalErrorHandler)(B || Error("MultiSpanProcessor: forceFlush failed")), Q()
                })
            })
        }
        onStart(A, Q) {
            for (let B of this._spanProcessors) B.onStart(A, Q)
        }
        onEnd(A) {
            for (let Q of this._spanProcessors) Q.onEnd(A)
        }
        shutdown() {
            let A = [];
            for (let Q of this._spanProcessors) A.push(Q.shutdown());
            return new Promise((Q, B) => {
                Promise.all(A).then(() => {
                    Q()
                }, B)
            })
        }
    }
    _L2.MultiSpanProcessor = RL2
});
