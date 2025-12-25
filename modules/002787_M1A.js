var M1A = U((oeQ) => {
    Object.defineProperty(oeQ, "__esModule", {
        value: !0
    });
    oeQ.DiagAPI = void 0;
    var GS8 = peQ(),
        ZS8 = neQ(),
        aeQ = wsA(),
        qsA = O1A(),
        YS8 = "diag";
    class sm1 {
        constructor() {
            function A(G) {
                return function(...Z) {
                    let Y = (0, qsA.getGlobal)("diag");
                    if (!Y) return;
                    return Y[G](...Z)
                }
            }
            let Q = this,
                B = (G, Z = {
                    logLevel: aeQ.DiagLogLevel.INFO
                }) => {
                    var Y, J, X;
                    if (G === Q) {
                        let K = Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
                        return Q.error((Y = K.stack) !== null && Y !== void 0 ? Y : K.message), !1
                    }
                    if (typeof Z === "number") Z = {
                        logLevel: Z
                    };
                    let I = (0, qsA.getGlobal)("diag"),
                        W = (0, ZS8.createLogLevelDiagLogger)((J = Z.logLevel) !== null && J !== void 0 ? J : aeQ.DiagLogLevel.INFO, G);
                    if (I && !Z.suppressOverrideMessage) {
                        let K = (X = Error().stack) !== null && X !== void 0 ? X : "<failed to generate stacktrace>";
                        I.warn(`Current logger will be overwritten from ${K}`), W.warn(`Current logger will overwrite one already registered from ${K}`)
                    }
                    return (0, qsA.registerGlobal)("diag", W, Q, !0)
                };
            Q.setLogger = B, Q.disable = () => {
                (0, qsA.unregisterGlobal)(YS8, Q)
            }, Q.createComponentLogger = (G) => {
                return new GS8.DiagComponentLogger(G)
            }, Q.verbose = A("verbose"), Q.debug = A("debug"), Q.info = A("info"), Q.warn = A("warn"), Q.error = A("error")
        }
        static instance() {
            if (!this._instance) this._instance = new sm1;
            return this._instance
        }
    }
    oeQ.DiagAPI = sm1
});
