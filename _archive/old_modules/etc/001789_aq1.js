var aq1 = U((I9Q) => {
    Object.defineProperty(I9Q, "__esModule", {
        value: !0
    });
    var j64 = ezA(),
        ZdA = xO(),
        T64 = LE(),
        lq1 = Bh(),
        E5A = T64.GLOBAL_OBJ,
        P64 = 1000,
        Y9Q, iq1, nq1;

    function S64(A) {
        lq1.addHandler("dom", A), lq1.maybeInstrument("dom", X9Q)
    }

    function X9Q() {
        if (!E5A.document) return;
        let A = lq1.triggerHandlers.bind(null, "dom"),
            Q = J9Q(A, !0);
        E5A.document.addEventListener("click", Q, !1), E5A.document.addEventListener("keypress", Q, !1), ["EventTarget", "Node"].forEach((B) => {
            let G = E5A[B] && E5A[B].prototype;
            if (!G || !G.hasOwnProperty || !G.hasOwnProperty("addEventListener")) return;
            ZdA.fill(G, "addEventListener", function(Z) {
                return function(Y, J, X) {
                    if (Y === "click" || Y == "keypress") try {
                        let I = this,
                            W = I.__sentry_instrumentation_handlers__ = I.__sentry_instrumentation_handlers__ || {},
                            K = W[Y] = W[Y] || {
                                refCount: 0
                            };
                        if (!K.handler) {
                            let V = J9Q(A);
                            K.handler = V, Z.call(this, Y, V, X)
                        }
                        K.refCount++
                    } catch (I) {}
                    return Z.call(this, Y, J, X)
                }
            }), ZdA.fill(G, "removeEventListener", function(Z) {
                return function(Y, J, X) {
                    if (Y === "click" || Y == "keypress") try {
                        let I = this,
                            W = I.__sentry_instrumentation_handlers__ || {},
                            K = W[Y];
                        if (K) {
                            if (K.refCount--, K.refCount <= 0) Z.call(this, Y, K.handler, X), K.handler = void 0, delete W[Y];
                            if (Object.keys(W).length === 0) delete I.__sentry_instrumentation_handlers__
                        }
                    } catch (I) {}
                    return Z.call(this, Y, J, X)
                }
            })
        })
    }

    function x64(A) {
        if (A.type !== iq1) return !1;
        try {
            if (!A.target || A.target._sentryId !== nq1) return !1
        } catch (Q) {}
        return !0
    }

    function y64(A, Q) {
        if (A !== "keypress") return !1;
        if (!Q || !Q.tagName) return !0;
        if (Q.tagName === "INPUT" || Q.tagName === "TEXTAREA" || Q.isContentEditable) return !1;
        return !0
    }

    function J9Q(A, Q = !1) {
        return (B) => {
            if (!B || B._sentryCaptured) return;
            let G = v64(B);
            if (y64(B.type, G)) return;
            if (ZdA.addNonEnumerableProperty(B, "_sentryCaptured", !0), G && !G._sentryId) ZdA.addNonEnumerableProperty(G, "_sentryId", j64.uuid4());
            let Z = B.type === "keypress" ? "input" : B.type;
            if (!x64(B)) A({
                event: B,
                name: Z,
                global: Q
            }), iq1 = B.type, nq1 = G ? G._sentryId : void 0;
            clearTimeout(Y9Q), Y9Q = E5A.setTimeout(() => {
                nq1 = void 0, iq1 = void 0
            }, P64)
        }
    }

    function v64(A) {
        try {
            return A.target
        } catch (Q) {
            return null
        }
    }
    I9Q.addClickKeypressInstrumentationHandler = S64;
    I9Q.instrumentDOM = X9Q
});
