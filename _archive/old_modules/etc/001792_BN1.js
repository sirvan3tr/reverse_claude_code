var BN1 = U((F9Q) => {
    Object.defineProperty(F9Q, "__esModule", {
        value: !0
    });
    var AN1 = LE(),
        QN1 = Bh(),
        JdA = null;

    function J84(A) {
        QN1.addHandler("error", A), QN1.maybeInstrument("error", X84)
    }

    function X84() {
        JdA = AN1.GLOBAL_OBJ.onerror, AN1.GLOBAL_OBJ.onerror = function(A, Q, B, G, Z) {
            let Y = {
                column: G,
                error: Z,
                line: B,
                msg: A,
                url: Q
            };
            if (QN1.triggerHandlers("error", Y), JdA && !JdA.__SENTRY_LOADER__) return JdA.apply(this, arguments);
            return !1
        }, AN1.GLOBAL_OBJ.onerror.__SENTRY_INSTRUMENTED__ = !0
    }
    F9Q.addGlobalErrorInstrumentationHandler = J84
});
