var sL2 = U((oL2) => {
    Object.defineProperty(oL2, "__esModule", {
        value: !0
    });
    oL2.NoopSpanProcessor = void 0;
    class aL2 {
        onStart(A, Q) {}
        onEnd(A) {}
        shutdown() {
            return Promise.resolve()
        }
        forceFlush() {
            return Promise.resolve()
        }
    }
    oL2.NoopSpanProcessor = aL2
});
