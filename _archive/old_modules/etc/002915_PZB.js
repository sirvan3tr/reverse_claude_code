var PZB = U((jZB) => {
    Object.defineProperty(jZB, "__esModule", {
        value: !0
    });
    jZB.NoopLogRecordProcessor = void 0;
    class _ZB {
        forceFlush() {
            return Promise.resolve()
        }
        onEmit(A, Q) {}
        shutdown() {
            return Promise.resolve()
        }
    }
    jZB.NoopLogRecordProcessor = _ZB
});
