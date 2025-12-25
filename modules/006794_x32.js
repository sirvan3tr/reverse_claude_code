var x32 = U((P32) => {
    Object.defineProperty(P32, "__esModule", {
        value: !0
    });
    P32.SharedArrayReceiverStrategy = P32.SharedArraySenderStrategy = void 0;
    var C35 = r51(),
        _PA;
    (function(A) {
        A.Continue = 0, A.Cancelled = 1
    })(_PA || (_PA = {}));
    class R32 {
        constructor() {
            this.buffers = new Map
        }
        enableCancellation(A) {
            if (A.id === null) return;
            let Q = new SharedArrayBuffer(4),
                B = new Int32Array(Q, 0, 1);
            B[0] = _PA.Continue, this.buffers.set(A.id, Q), A.$cancellationData = Q
        }
        async sendCancellation(A, Q) {
            let B = this.buffers.get(Q);
            if (B === void 0) return;
            let G = new Int32Array(B, 0, 1);
            Atomics.store(G, 0, _PA.Cancelled)
        }
        cleanup(A) {
            this.buffers.delete(A)
        }
        dispose() {
            this.buffers.clear()
        }
    }
    P32.SharedArraySenderStrategy = R32;
    class _32 {
        constructor(A) {
            this.data = new Int32Array(A, 0, 1)
        }
        get isCancellationRequested() {
            return Atomics.load(this.data, 0) === _PA.Cancelled
        }
        get onCancellationRequested() {
            throw Error("Cancellation over SharedArrayBuffer doesn't support cancellation events")
        }
    }
    class j32 {
        constructor(A) {
            this.token = new _32(A)
        }
        cancel() {}
        dispose() {}
    }
    class T32 {
        constructor() {
            this.kind = "request"
        }
        createCancellationTokenSource(A) {
            let Q = A.$cancellationData;
            if (Q === void 0) return new C35.CancellationTokenSource;
            return new j32(Q)
        }
    }
    P32.SharedArrayReceiverStrategy = T32
});
