var zJQ = U((EJQ) => {
    Object.defineProperty(EJQ, "__esModule", {
        value: !0
    });
    var WJQ = G6(),
        Y_4 = CQ(),
        J_4 = dCA(),
        KJQ = "Dedupe",
        X_4 = () => {
            let A;
            return {
                name: KJQ,
                setupOnce() {},
                processEvent(Q) {
                    if (Q.type) return Q;
                    try {
                        if (HJQ(Q, A)) return J_4.DEBUG_BUILD && Y_4.logger.warn("Event dropped due to being a duplicate of previously captured event."), null
                    } catch (B) {}
                    return A = Q
                }
            }
        },
        VJQ = WJQ.defineIntegration(X_4),
        I_4 = WJQ.convertIntegrationFnToClass(KJQ, VJQ);

    function HJQ(A, Q) {
        if (!Q) return !1;
        if (W_4(A, Q)) return !0;
        if (K_4(A, Q)) return !0;
        return !1
    }

    function W_4(A, Q) {
        let B = A.message,
            G = Q.message;
        if (!B && !G) return !1;
        if (B && !G || !B && G) return !1;
        if (B !== G) return !1;
        if (!FJQ(A, Q)) return !1;
        if (!DJQ(A, Q)) return !1;
        return !0
    }

    function K_4(A, Q) {
        let B = XJQ(Q),
            G = XJQ(A);
        if (!B || !G) return !1;
        if (B.type !== G.type || B.value !== G.value) return !1;
        if (!FJQ(A, Q)) return !1;
        if (!DJQ(A, Q)) return !1;
        return !0
    }

    function DJQ(A, Q) {
        let B = IJQ(A),
            G = IJQ(Q);
        if (!B && !G) return !0;
        if (B && !G || !B && G) return !1;
        if (B = B, G = G, G.length !== B.length) return !1;
        for (let Z = 0; Z < G.length; Z++) {
            let Y = G[Z],
                J = B[Z];
            if (Y.filename !== J.filename || Y.lineno !== J.lineno || Y.colno !== J.colno || Y.function !== J.function) return !1
        }
        return !0
    }

    function FJQ(A, Q) {
        let B = A.fingerprint,
            G = Q.fingerprint;
        if (!B && !G) return !0;
        if (B && !G || !B && G) return !1;
        B = B, G = G;
        try {
            return B.join("") === G.join("")
        } catch (Z) {
            return !1
        }
    }

    function XJQ(A) {
        return A.exception && A.exception.values && A.exception.values[0]
    }

    function IJQ(A) {
        let Q = A.exception;
        if (Q) try {
            return Q.values[0].stacktrace.frames
        } catch (B) {
            return
        }
        return
    }
    EJQ.Dedupe = I_4;
    EJQ._shouldDropEvent = HJQ;
    EJQ.dedupeIntegration = VJQ
});
