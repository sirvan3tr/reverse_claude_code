var hpA = U((QYQ) => {
    Object.defineProperty(QYQ, "__esModule", {
        value: !0
    });
    var fpA = G6(),
        HO4 = CQ(),
        DO4 = uCA(),
        sZQ = HO1(),
        tZQ = "OnUncaughtException",
        FO4 = (A = {}) => {
            let Q = {
                exitEvenIfOtherHandlersAreRegistered: !0,
                ...A
            };
            return {
                name: tZQ,
                setupOnce() {},
                setup(B) {
                    global.process.on("uncaughtException", AYQ(B, Q))
                }
            }
        },
        eZQ = fpA.defineIntegration(FO4),
        EO4 = fpA.convertIntegrationFnToClass(tZQ, eZQ);

    function AYQ(A, Q) {
        let G = !1,
            Z = !1,
            Y = !1,
            J, X = A.getOptions();
        return Object.assign((I) => {
            let W = sZQ.logAndExitProcess;
            if (Q.onFatalError) W = Q.onFatalError;
            else if (X.onFatalError) W = X.onFatalError;
            let V = global.process.listeners("uncaughtException").reduce((D, F) => {
                    if (F.name === "domainUncaughtExceptionClear" || F.tag && F.tag === "sentry_tracingErrorCallback" || F._errorHandler) return D;
                    else return D + 1
                }, 0) === 0,
                H = Q.exitEvenIfOtherHandlersAreRegistered || V;
            if (!G) {
                if (J = I, G = !0, fpA.getClient() === A) fpA.captureException(I, {
                    originalException: I,
                    captureContext: {
                        level: "fatal"
                    },
                    mechanism: {
                        handled: !1,
                        type: "onuncaughtexception"
                    }
                });
                if (!Y && H) Y = !0, W(I)
            } else if (H) {
                if (Y) DO4.DEBUG_BUILD && HO4.logger.warn("uncaught exception after calling fatal error shutdown callback - this is bad! forcing shutdown"), sZQ.logAndExitProcess(I);
                else if (!Z) Z = !0, setTimeout(() => {
                    if (!Y) Y = !0, W(J, I)
                }, 2000)
            }
        }, {
            _errorHandler: !0
        })
    }
    QYQ.OnUncaughtException = EO4;
    QYQ.makeErrorHandler = AYQ;
    QYQ.onUncaughtExceptionIntegration = eZQ
});
