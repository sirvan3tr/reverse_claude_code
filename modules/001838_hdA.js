var hdA = U((r6Q) => {
    Object.defineProperty(r6Q, "__esModule", {
        value: !0
    });
    var zCA = CQ(),
        PW4 = XK(),
        dc = cx(),
        kdA = DU();
    ydA();
    N5A();
    var SW4 = _e(),
        L5A = vO(),
        eN1 = tN1(),
        l6Q = vdA();

    function xW4(A, Q, B = () => {}, G = () => {}) {
        let Z = dc.getCurrentHub(),
            Y = L5A.getCurrentScope(),
            J = Y.getSpan(),
            X = fdA(A),
            I = bdA(Z, {
                parentSpan: J,
                spanContext: X,
                forceTransaction: !1,
                scope: Y
            });
        return Y.setSpan(I), eN1.handleCallbackErrors(() => Q(I), (W) => {
            I && I.setStatus("internal_error"), B(W, I)
        }, () => {
            I && I.end(), Y.setSpan(J), G()
        })
    }

    function i6Q(A, Q) {
        let B = fdA(A);
        return dc.runWithAsyncContext(() => {
            return L5A.withScope(A.scope, (G) => {
                let Z = dc.getCurrentHub(),
                    Y = G.getSpan(),
                    X = A.onlyIfParent && !Y ? void 0 : bdA(Z, {
                        parentSpan: Y,
                        spanContext: B,
                        forceTransaction: A.forceTransaction,
                        scope: G
                    });
                return eN1.handleCallbackErrors(() => Q(X), () => {
                    if (X) {
                        let {
                            status: I
                        } = kdA.spanToJSON(X);
                        if (!I || I === "ok") X.setStatus("internal_error")
                    }
                }, () => X && X.end())
            })
        })
    }
    var yW4 = i6Q;

    function vW4(A, Q) {
        let B = fdA(A);
        return dc.runWithAsyncContext(() => {
            return L5A.withScope(A.scope, (G) => {
                let Z = dc.getCurrentHub(),
                    Y = G.getSpan(),
                    X = A.onlyIfParent && !Y ? void 0 : bdA(Z, {
                        parentSpan: Y,
                        spanContext: B,
                        forceTransaction: A.forceTransaction,
                        scope: G
                    });

                function I() {
                    X && X.end()
                }
                return eN1.handleCallbackErrors(() => Q(X, I), () => {
                    if (X && X.isRecording()) {
                        let {
                            status: W
                        } = kdA.spanToJSON(X);
                        if (!W || W === "ok") X.setStatus("internal_error")
                    }
                })
            })
        })
    }

    function kW4(A) {
        if (!l6Q.hasTracingEnabled()) return;
        let Q = fdA(A),
            B = dc.getCurrentHub(),
            G = A.scope ? A.scope.getSpan() : n6Q();
        if (A.onlyIfParent && !G) return;
        let J = (A.scope || L5A.getCurrentScope()).clone();
        return bdA(B, {
            parentSpan: G,
            spanContext: Q,
            forceTransaction: A.forceTransaction,
            scope: J
        })
    }

    function n6Q() {
        return L5A.getCurrentScope().getSpan()
    }
    var bW4 = ({
        sentryTrace: A,
        baggage: Q
    }, B) => {
        let G = L5A.getCurrentScope(),
            {
                traceparentData: Z,
                dynamicSamplingContext: Y,
                propagationContext: J
            } = zCA.tracingContextFromHeaders(A, Q);
        if (G.setPropagationContext(J), PW4.DEBUG_BUILD && Z) zCA.logger.log(`[Tracing] Continuing trace ${Z.traceId}.`);
        let X = {
            ...Z,
            metadata: zCA.dropUndefinedKeys({
                dynamicSamplingContext: Y
            })
        };
        if (!B) return X;
        return dc.runWithAsyncContext(() => {
            return B(X)
        })
    };

    function bdA(A, {
        parentSpan: Q,
        spanContext: B,
        forceTransaction: G,
        scope: Z
    }) {
        if (!l6Q.hasTracingEnabled()) return;
        let Y = dc.getIsolationScope(),
            J;
        if (Q && !G) J = Q.startChild(B);
        else if (Q) {
            let X = SW4.getDynamicSamplingContextFromSpan(Q),
                {
                    traceId: I,
                    spanId: W
                } = Q.spanContext(),
                K = kdA.spanIsSampled(Q);
            J = A.startTransaction({
                traceId: I,
                parentSpanId: W,
                parentSampled: K,
                ...B,
                metadata: {
                    dynamicSamplingContext: X,
                    ...B.metadata
                }
            })
        } else {
            let {
                traceId: X,
                dsc: I,
                parentSpanId: W,
                sampled: K
            } = {
                ...Y.getPropagationContext(),
                ...Z.getPropagationContext()
            };
            J = A.startTransaction({
                traceId: X,
                parentSpanId: W,
                parentSampled: K,
                ...B,
                metadata: {
                    dynamicSamplingContext: I,
                    ...B.metadata
                }
            })
        }
        return Z.setSpan(J), fW4(J, Z, Y), J
    }

    function fdA(A) {
        if (A.startTime) {
            let Q = {
                ...A
            };
            return Q.startTimestamp = kdA.spanTimeInputToSeconds(A.startTime), delete Q.startTime, Q
        }
        return A
    }
    var a6Q = "_sentryScope",
        o6Q = "_sentryIsolationScope";

    function fW4(A, Q, B) {
        if (A) zCA.addNonEnumerableProperty(A, o6Q, B), zCA.addNonEnumerableProperty(A, a6Q, Q)
    }

    function hW4(A) {
        return {
            scope: A[a6Q],
            isolationScope: A[o6Q]
        }
    }
    r6Q.continueTrace = bW4;
    r6Q.getActiveSpan = n6Q;
    r6Q.getCapturedScopesOnSpan = hW4;
    r6Q.startActiveSpan = yW4;
    r6Q.startInactiveSpan = kW4;
    r6Q.startSpan = i6Q;
    r6Q.startSpanManual = vW4;
    r6Q.trace = xW4
});
