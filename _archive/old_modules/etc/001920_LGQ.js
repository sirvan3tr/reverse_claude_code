var LGQ = U((NGQ) => {
    Object.defineProperty(NGQ, "__esModule", {
        value: !0
    });
    var eI = G6(),
        kO = CQ(),
        nc = zU(),
        bw4 = fL1(),
        zGQ = b5A(),
        bCA = lL1(),
        $GQ = NpA(),
        rq = aq(),
        UGQ = "BrowserTracing",
        fw4 = {
            ...eI.TRACING_DEFAULTS,
            instrumentNavigation: !0,
            instrumentPageLoad: !0,
            markBackgroundSpan: !0,
            enableLongTask: !0,
            enableInp: !1,
            interactionsSampleRate: 1,
            _experiments: {},
            ...$GQ.defaultRequestInstrumentationOptions
        },
        hw4 = (A = {}) => {
            let Q = nc.DEBUG_BUILD ? !!(A.tracePropagationTargets || A.tracingOrigins) : !1;
            if (eI.addTracingExtensions(), !A.tracePropagationTargets && A.tracingOrigins) A.tracePropagationTargets = A.tracingOrigins;
            let B = {
                    ...fw4,
                    ...A
                },
                G = bCA.startTrackingWebVitals(),
                Z = {};
            if (B.enableInp) bCA.startTrackingINP(Z, B.interactionsSampleRate);
            if (B.enableLongTask) bCA.startTrackingLongTasks();
            if (B._experiments.enableInteractions) bCA.startTrackingInteractions();
            let Y = {
                name: void 0,
                context: void 0
            };

            function J(X) {
                let I = eI.getCurrentHub(),
                    {
                        beforeStartSpan: W,
                        idleTimeout: K,
                        finalTimeout: V,
                        heartbeatInterval: H
                    } = B,
                    D = X.op === "pageload",
                    F;
                if (D) {
                    let L = D ? oL1("sentry-trace") : "",
                        N = D ? oL1("baggage") : void 0,
                        {
                            traceId: M,
                            dsc: R,
                            parentSpanId: j,
                            sampled: P
                        } = kO.propagationContextFromHeaders(L, N);
                    F = {
                        traceId: M,
                        parentSpanId: j,
                        parentSampled: P,
                        ...X,
                        metadata: {
                            ...X.metadata,
                            dynamicSamplingContext: R
                        },
                        trimEnd: !0
                    }
                } else F = {
                    trimEnd: !0,
                    ...X
                };
                let E = W ? W(F) : F;
                if (E.metadata = E.name !== F.name ? {
                        ...E.metadata,
                        source: "custom"
                    } : E.metadata, Y.name = E.name, Y.context = E, E.sampled === !1) nc.DEBUG_BUILD && kO.logger.log(`[Tracing] Will not send ${E.op} transaction because of beforeNavigate.`);
                nc.DEBUG_BUILD && kO.logger.log(`[Tracing] Starting ${E.op} transaction on scope`);
                let {
                    location: z
                } = rq.WINDOW, $ = eI.startIdleTransaction(I, E, K, V, !0, {
                    location: z
                }, H, D);
                if (D && rq.WINDOW.document) {
                    if (rq.WINDOW.document.addEventListener("readystatechange", () => {
                            if (["interactive", "complete"].includes(rq.WINDOW.document.readyState)) $.sendAutoFinishSignal()
                        }), ["interactive", "complete"].includes(rq.WINDOW.document.readyState)) $.sendAutoFinishSignal()
                }
                return $.registerBeforeFinishCallback((L) => {
                    G(), bCA.addPerformanceEntries(L)
                }), $
            }
            return {
                name: UGQ,
                setupOnce: () => {},
                afterAllSetup(X) {
                    let I = X.getOptions(),
                        {
                            markBackgroundSpan: W,
                            traceFetch: K,
                            traceXHR: V,
                            shouldCreateSpanForRequest: H,
                            enableHTTPTimings: D,
                            _experiments: F
                        } = B,
                        E = I && I.tracePropagationTargets,
                        z = E || B.tracePropagationTargets;
                    if (nc.DEBUG_BUILD && Q && E) kO.logger.warn("[Tracing] The `tracePropagationTargets` option was set in the BrowserTracing integration and top level `Sentry.init`. The top level `Sentry.init` value is being used.");
                    let $, L = rq.WINDOW.location && rq.WINDOW.location.href;
                    if (X.on) X.on("startNavigationSpan", (N) => {
                        if ($) nc.DEBUG_BUILD && kO.logger.log(`[Tracing] Finishing current transaction with op: ${eI.spanToJSON($).op}`), $.end();
                        $ = J({
                            op: "navigation",
                            ...N
                        })
                    }), X.on("startPageLoadSpan", (N) => {
                        if ($) nc.DEBUG_BUILD && kO.logger.log(`[Tracing] Finishing current transaction with op: ${eI.spanToJSON($).op}`), $.end();
                        $ = J({
                            op: "pageload",
                            ...N
                        })
                    });
                    if (B.instrumentPageLoad && X.emit && rq.WINDOW.location) {
                        let N = {
                            name: rq.WINDOW.location.pathname,
                            startTimestamp: kO.browserPerformanceTimeOrigin ? kO.browserPerformanceTimeOrigin / 1000 : void 0,
                            origin: "auto.pageload.browser",
                            attributes: {
                                [eI.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "url"
                            }
                        };
                        wGQ(X, N)
                    }
                    if (B.instrumentNavigation && X.emit && rq.WINDOW.location) kO.addHistoryInstrumentationHandler(({
                        to: N,
                        from: M
                    }) => {
                        if (M === void 0 && L && L.indexOf(N) !== -1) {
                            L = void 0;
                            return
                        }
                        if (M !== N) {
                            L = void 0;
                            let R = {
                                name: rq.WINDOW.location.pathname,
                                origin: "auto.navigation.browser",
                                attributes: {
                                    [eI.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "url"
                                }
                            };
                            qGQ(X, R)
                        }
                    });
                    if (W) bw4.registerBackgroundTabDetection();
                    if (F.enableInteractions) gw4(B, Y);
                    if (B.enableInp) mw4(Z, Y);
                    $GQ.instrumentOutgoingRequests({
                        traceFetch: K,
                        traceXHR: V,
                        tracePropagationTargets: z,
                        shouldCreateSpanForRequest: H,
                        enableHTTPTimings: D
                    })
                },
                options: B
            }
        };

    function wGQ(A, Q) {
        if (!A.emit) return;
        A.emit("startPageLoadSpan", Q);
        let B = eI.getActiveSpan();
        return (B && eI.spanToJSON(B).op) === "pageload" ? B : void 0
    }

    function qGQ(A, Q) {
        if (!A.emit) return;
        A.emit("startNavigationSpan", Q);
        let B = eI.getActiveSpan();
        return (B && eI.spanToJSON(B).op) === "navigation" ? B : void 0
    }

    function oL1(A) {
        let Q = kO.getDomElement(`meta[name=${A}]`);
        return Q ? Q.getAttribute("content") : void 0
    }

    function gw4(A, Q) {
        let B, G = () => {
            let {
                idleTimeout: Z,
                finalTimeout: Y,
                heartbeatInterval: J
            } = A, X = "ui.action.click", I = eI.getActiveTransaction();
            if (I && I.op && ["navigation", "pageload"].includes(I.op)) {
                nc.DEBUG_BUILD && kO.logger.warn("[Tracing] Did not create ui.action.click transaction because a pageload or navigation transaction is in progress.");
                return
            }
            if (B) B.setFinishReason("interactionInterrupted"), B.end(), B = void 0;
            if (!Q.name) {
                nc.DEBUG_BUILD && kO.logger.warn("[Tracing] Did not create ui.action.click transaction because _latestRouteName is missing.");
                return
            }
            let {
                location: W
            } = rq.WINDOW, K = {
                name: Q.name,
                op: "ui.action.click",
                trimEnd: !0,
                data: {
                    [eI.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: Q.context ? dw4(Q.context) : "url"
                }
            };
            B = eI.startIdleTransaction(eI.getCurrentHub(), K, Z, Y, !0, {
                location: W
            }, J)
        };
        ["click"].forEach((Z) => {
            if (rq.WINDOW.document) addEventListener(Z, G, {
                once: !1,
                capture: !0
            })
        })
    }

    function uw4(A) {
        return "duration" in A
    }
    var CGQ = 10;

    function mw4(A, Q) {
        let B = ({
            entries: G
        }) => {
            let Z = eI.getClient(),
                Y = Z !== void 0 && Z.getIntegrationByName !== void 0 ? Z.getIntegrationByName("Replay") : void 0,
                J = Y !== void 0 ? Y.getReplayId() : void 0,
                X = eI.getActiveTransaction(),
                I = eI.getCurrentScope(),
                W = I !== void 0 ? I.getUser() : void 0;
            G.forEach((K) => {
                if (uw4(K)) {
                    let V = K.interactionId;
                    if (V === void 0) return;
                    let H = A[V],
                        D = K.duration,
                        F = K.startTime,
                        E = Object.keys(A),
                        z = E.length > 0 ? E.reduce(($, L) => {
                            return A[$].duration < A[L].duration ? $ : L
                        }) : void 0;
                    if (K.entryType === "first-input") {
                        if (E.map((L) => A[L]).some((L) => {
                                return L.duration === D && L.startTime === F
                            })) return
                    }
                    if (!V) return;
                    if (H) H.duration = Math.max(H.duration, D);
                    else if (E.length < CGQ || z === void 0 || D > A[z].duration) {
                        let {
                            name: $,
                            context: L
                        } = Q;
                        if ($ && L) {
                            if (z && Object.keys(A).length >= CGQ) delete A[z];
                            A[V] = {
                                routeName: $,
                                duration: D,
                                parentContext: L,
                                user: W,
                                activeTransaction: X,
                                replayId: J,
                                startTime: F
                            }
                        }
                    }
                }
            })
        };
        zGQ.addPerformanceInstrumentationHandler("event", B), zGQ.addPerformanceInstrumentationHandler("first-input", B)
    }

    function dw4(A) {
        let Q = A.attributes && A.attributes[eI.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE],
            B = A.data && A.data[eI.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE],
            G = A.metadata && A.metadata.source;
        return Q || B || G
    }
    NGQ.BROWSER_TRACING_INTEGRATION_ID = UGQ;
    NGQ.browserTracingIntegration = hw4;
    NGQ.getMetaContent = oL1;
    NGQ.startBrowserTracingNavigationSpan = qGQ;
    NGQ.startBrowserTracingPageLoadSpan = wGQ
});
