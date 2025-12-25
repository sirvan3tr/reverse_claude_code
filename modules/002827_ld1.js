var ld1 = U((M0B) => {
    Object.defineProperty(M0B, "__esModule", {
        value: !0
    });
    M0B.NOOP_LOGGER_PROVIDER = M0B.NoopLoggerProvider = void 0;
    var Zy8 = _sA();
    class cd1 {
        getLogger(A, Q, B) {
            return new Zy8.NoopLogger
        }
    }
    M0B.NoopLoggerProvider = cd1;
    M0B.NOOP_LOGGER_PROVIDER = new cd1
});
