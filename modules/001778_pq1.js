var pq1 = U((B9Q) => {
    Object.defineProperty(B9Q, "__esModule", {
        value: !0
    });
    var mq1 = Fj(),
        Y64 = xO(),
        GdA = LE(),
        dq1 = Bh();

    function J64(A) {
        dq1.addHandler("console", A), dq1.maybeInstrument("console", X64)
    }

    function X64() {
        if (!("console" in GdA.GLOBAL_OBJ)) return;
        mq1.CONSOLE_LEVELS.forEach(function(A) {
            if (!(A in GdA.GLOBAL_OBJ.console)) return;
            Y64.fill(GdA.GLOBAL_OBJ.console, A, function(Q) {
                return mq1.originalConsoleMethods[A] = Q,
                    function(...B) {
                        let G = {
                            args: B,
                            level: A
                        };
                        dq1.triggerHandlers("console", G);
                        let Z = mq1.originalConsoleMethods[A];
                        Z && Z.apply(GdA.GLOBAL_OBJ.console, B)
                    }
            })
        })
    }
    B9Q.addConsoleInstrumentationHandler = J64
});
