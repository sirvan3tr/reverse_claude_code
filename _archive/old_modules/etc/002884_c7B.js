var c7B = U((d7B) => {
    Object.defineProperty(d7B, "__esModule", {
        value: !0
    });
    d7B.diagLogLevelFromString = void 0;
    var zg = y9(),
        m7B = {
            ALL: zg.DiagLogLevel.ALL,
            VERBOSE: zg.DiagLogLevel.VERBOSE,
            DEBUG: zg.DiagLogLevel.DEBUG,
            INFO: zg.DiagLogLevel.INFO,
            WARN: zg.DiagLogLevel.WARN,
            ERROR: zg.DiagLogLevel.ERROR,
            NONE: zg.DiagLogLevel.NONE
        };

    function Oi8(A) {
        if (A == null) return;
        let Q = m7B[A.toUpperCase()];
        if (Q == null) return zg.diag.warn(`Unknown log level "${A}", expected one of ${Object.keys(m7B)}, using default`), zg.DiagLogLevel.INFO;
        return Q
    }
    d7B.diagLogLevelFromString = Oi8
});
