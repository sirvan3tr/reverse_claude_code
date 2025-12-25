var vZB = U((xZB) => {
    Object.defineProperty(xZB, "__esModule", {
        value: !0
    });
    xZB.MultiLogRecordProcessor = void 0;
    var Sa8 = O3();
    class SZB {
        processors;
        forceFlushTimeoutMillis;
        constructor(A, Q) {
            this.processors = A, this.forceFlushTimeoutMillis = Q
        }
        async forceFlush() {
            let A = this.forceFlushTimeoutMillis;
            await Promise.all(this.processors.map((Q) => (0, Sa8.callWithTimeout)(Q.forceFlush(), A)))
        }
        onEmit(A, Q) {
            this.processors.forEach((B) => B.onEmit(A, Q))
        }
        async shutdown() {
            await Promise.all(this.processors.map((A) => A.shutdown()))
        }
    }
    xZB.MultiLogRecordProcessor = SZB
});
