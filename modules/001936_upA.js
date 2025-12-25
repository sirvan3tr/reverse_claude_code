var upA = U((JYQ) => {
    Object.defineProperty(JYQ, "__esModule", {
        value: !0
    });
    var gpA = G6(),
        BYQ = CQ(),
        UO4 = HO1(),
        GYQ = "OnUnhandledRejection",
        wO4 = (A = {}) => {
            let Q = A.mode || "warn";
            return {
                name: GYQ,
                setupOnce() {},
                setup(B) {
                    global.process.on("unhandledRejection", YYQ(B, {
                        mode: Q
                    }))
                }
            }
        },
        ZYQ = gpA.defineIntegration(wO4),
        qO4 = gpA.convertIntegrationFnToClass(GYQ, ZYQ);

    function YYQ(A, Q) {
        return function(G, Z) {
            if (gpA.getClient() !== A) return;
            gpA.captureException(G, {
                originalException: Z,
                captureContext: {
                    extra: {
                        unhandledPromiseRejection: !0
                    }
                },
                mechanism: {
                    handled: !1,
                    type: "onunhandledrejection"
                }
            }), NO4(G, Q)
        }
    }

    function NO4(A, Q) {
        let B = "This error originated either by throwing inside of an async function without a catch block, or by rejecting a promise which was not handled with .catch(). The promise rejected with the reason:";
        if (Q.mode === "warn") BYQ.consoleSandbox(() => {
            console.warn(B), console.error(A && A.stack ? A.stack : A)
        });
        else if (Q.mode === "strict") BYQ.consoleSandbox(() => {
            console.warn(B)
        }), UO4.logAndExitProcess(A)
    }
    JYQ.OnUnhandledRejection = qO4;
    JYQ.makeUnhandledPromiseHandler = YYQ;
    JYQ.onUnhandledRejectionIntegration = ZYQ
});
