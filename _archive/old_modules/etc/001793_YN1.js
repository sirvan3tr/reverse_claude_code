var YN1 = U((E9Q) => {
    Object.defineProperty(E9Q, "__esModule", {
        value: !0
    });
    var GN1 = LE(),
        ZN1 = Bh(),
        XdA = null;

    function W84(A) {
        ZN1.addHandler("unhandledrejection", A), ZN1.maybeInstrument("unhandledrejection", K84)
    }

    function K84() {
        XdA = GN1.GLOBAL_OBJ.onunhandledrejection, GN1.GLOBAL_OBJ.onunhandledrejection = function(A) {
            let Q = A;
            if (ZN1.triggerHandlers("unhandledrejection", Q), XdA && !XdA.__SENTRY_LOADER__) return XdA.apply(this, arguments);
            return !0
        }, GN1.GLOBAL_OBJ.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0
    }
    E9Q.addGlobalUnhandledRejectionInstrumentationHandler = W84
});
