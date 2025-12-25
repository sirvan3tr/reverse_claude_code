var jE = U((TIQ) => {
    Object.defineProperty(TIQ, "__esModule", {
        value: !0
    });
    TIQ.Log = TIQ.LogLevel = void 0;
    var hx4 = " DEBUG ",
        gx4 = "  INFO ",
        ux4 = "  WARN ",
        mx4 = " ERROR ";

    function HcA(A) {
        return A.unshift("[Statsig]"), A
    }
    TIQ.LogLevel = {
        None: 0,
        Error: 1,
        Warn: 2,
        Info: 3,
        Debug: 4
    };
    class ae {
        static info(...A) {
            if (ae.level >= TIQ.LogLevel.Info) console.info(gx4, ...HcA(A))
        }
        static debug(...A) {
            if (ae.level >= TIQ.LogLevel.Debug) console.debug(hx4, ...HcA(A))
        }
        static warn(...A) {
            if (ae.level >= TIQ.LogLevel.Warn) console.warn(ux4, ...HcA(A))
        }
        static error(...A) {
            if (ae.level >= TIQ.LogLevel.Error) console.error(mx4, ...HcA(A))
        }
    }
    TIQ.Log = ae;
    ae.level = TIQ.LogLevel.Warn
});
