var AJQ = U((eYQ) => {
    Object.defineProperty(eYQ, "__esModule", {
        value: !0
    });
    var le = G6(),
        ie = CQ(),
        sYQ = "CaptureConsole",
        nR4 = (A = {}) => {
            let Q = A.levels || ie.CONSOLE_LEVELS;
            return {
                name: sYQ,
                setupOnce() {},
                setup(B) {
                    if (!("console" in ie.GLOBAL_OBJ)) return;
                    ie.addConsoleInstrumentationHandler(({
                        args: G,
                        level: Z
                    }) => {
                        if (le.getClient() !== B || !Q.includes(Z)) return;
                        oR4(G, Z)
                    })
                }
            }
        },
        tYQ = le.defineIntegration(nR4),
        aR4 = le.convertIntegrationFnToClass(sYQ, tYQ);

    function oR4(A, Q) {
        let B = {
            level: ie.severityLevelFromString(Q),
            extra: {
                arguments: A
            }
        };
        le.withScope((G) => {
            if (G.addEventProcessor((J) => {
                    return J.logger = "console", ie.addExceptionMechanism(J, {
                        handled: !1,
                        type: "console"
                    }), J
                }), Q === "assert" && A[0] === !1) {
                let J = `Assertion failed: ${ie.safeJoin(A.slice(1)," ")||"console.assert"}`;
                G.setExtra("arguments", A.slice(1)), le.captureMessage(J, B);
                return
            }
            let Z = A.find((J) => J instanceof Error);
            if (Q === "error" && Z) {
                le.captureException(Z, B);
                return
            }
            let Y = ie.safeJoin(A, " ");
            le.captureMessage(Y, B)
        })
    }
    eYQ.CaptureConsole = aR4;
    eYQ.captureConsoleIntegration = tYQ
});
