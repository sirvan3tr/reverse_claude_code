var j9Q = U((_9Q) => {
    Object.defineProperty(_9Q, "__esModule", {
        value: !0
    });
    var _84 = mx(),
        j84 = Fj(),
        q9Q = pq1(),
        N9Q = aq1(),
        L9Q = eq1(),
        O9Q = BN1(),
        M9Q = YN1(),
        R9Q = XN1(),
        WN1 = IN1();

    function T84(A, Q) {
        switch (A) {
            case "console":
                return q9Q.addConsoleInstrumentationHandler(Q);
            case "dom":
                return N9Q.addClickKeypressInstrumentationHandler(Q);
            case "xhr":
                return WN1.addXhrInstrumentationHandler(Q);
            case "fetch":
                return L9Q.addFetchInstrumentationHandler(Q);
            case "history":
                return R9Q.addHistoryInstrumentationHandler(Q);
            case "error":
                return O9Q.addGlobalErrorInstrumentationHandler(Q);
            case "unhandledrejection":
                return M9Q.addGlobalUnhandledRejectionInstrumentationHandler(Q);
            default:
                _84.DEBUG_BUILD && j84.logger.warn("unknown instrumentation type:", A)
        }
    }
    _9Q.addConsoleInstrumentationHandler = q9Q.addConsoleInstrumentationHandler;
    _9Q.addClickKeypressInstrumentationHandler = N9Q.addClickKeypressInstrumentationHandler;
    _9Q.addFetchInstrumentationHandler = L9Q.addFetchInstrumentationHandler;
    _9Q.addGlobalErrorInstrumentationHandler = O9Q.addGlobalErrorInstrumentationHandler;
    _9Q.addGlobalUnhandledRejectionInstrumentationHandler = M9Q.addGlobalUnhandledRejectionInstrumentationHandler;
    _9Q.addHistoryInstrumentationHandler = R9Q.addHistoryInstrumentationHandler;
    _9Q.SENTRY_XHR_DATA_KEY = WN1.SENTRY_XHR_DATA_KEY;
    _9Q.addXhrInstrumentationHandler = WN1.addXhrInstrumentationHandler;
    _9Q.addInstrumentationHandler = T84
});
