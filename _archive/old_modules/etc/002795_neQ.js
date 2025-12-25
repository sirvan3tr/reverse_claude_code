var neQ = U((leQ) => {
    Object.defineProperty(leQ, "__esModule", {
        value: !0
    });
    leQ.createLogLevelDiagLogger = void 0;
    var Dg = wsA();

    function BS8(A, Q) {
        if (A < Dg.DiagLogLevel.NONE) A = Dg.DiagLogLevel.NONE;
        else if (A > Dg.DiagLogLevel.ALL) A = Dg.DiagLogLevel.ALL;
        Q = Q || {};

        function B(G, Z) {
            let Y = Q[G];
            if (typeof Y === "function" && A >= Z) return Y.bind(Q);
            return function() {}
        }
        return {
            error: B("error", Dg.DiagLogLevel.ERROR),
            warn: B("warn", Dg.DiagLogLevel.WARN),
            info: B("info", Dg.DiagLogLevel.INFO),
            debug: B("debug", Dg.DiagLogLevel.DEBUG),
            verbose: B("verbose", Dg.DiagLogLevel.VERBOSE)
        }
    }
    leQ.createLogLevelDiagLogger = BS8
});
