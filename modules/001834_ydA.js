var ydA = U((m6Q) => {
    Object.defineProperty(m6Q, "__esModule", {
        value: !0
    });
    var aN1 = CQ(),
        FW4 = XK(),
        EW4 = xdA(),
        u6Q = !1;

    function zW4() {
        if (u6Q) return;
        u6Q = !0, aN1.addGlobalErrorInstrumentationHandler(oN1), aN1.addGlobalUnhandledRejectionInstrumentationHandler(oN1)
    }

    function oN1() {
        let A = EW4.getActiveTransaction();
        if (A) FW4.DEBUG_BUILD && aN1.logger.log("[Tracing] Transaction: internal_error -> Global error occured"), A.setStatus("internal_error")
    }
    oN1.tag = "sentry_tracingErrorCallback";
    m6Q.registerErrorInstrumentation = zW4
});
