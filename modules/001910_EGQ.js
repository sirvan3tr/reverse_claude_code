var EGQ = U((FGQ) => {
    Object.defineProperty(FGQ, "__esModule", {
        value: !0
    });
    var $j = G6(),
        Dh = CQ(),
        ic = zU(),
        jw4 = fL1(),
        WGQ = b5A(),
        kCA = lL1(),
        VGQ = NpA(),
        Tw4 = IGQ(),
        fe = aq(),
        HGQ = "BrowserTracing",
        Pw4 = {
            ...$j.TRACING_DEFAULTS,
            markBackgroundTransactions: !0,
            routingInstrumentation: Tw4.instrumentRoutingWithDefaults,
            startTransactionOnLocationChange: !0,
            startTransactionOnPageLoad: !0,
            enableLongTask: !0,
            enableInp: !1,
            interactionsSampleRate: 1,
            _experiments: {},
            ...VGQ.defaultRequestInstrumentationOptions
        },
        KGQ = 10;
    class DGQ {
        constructor(A) {
            if (this.name = HGQ, this._hasSetTracePropagationTargets = !1, $j.addTracingExtensions(), ic.DEBUG_BUILD) this._hasSetTracePropagationTargets = !!(A && (A.tracePropagationTargets || A.tracingOrigins));
            if (this.options = {
                    ...Pw4,
                    ...A
                }, this.options._experiments.enableLongTask !== void 0) this.options.enableLongTask = this.options._experiments.enableLongTask;
            if (A && !A.tracePropagationTargets && A.tracingOrigins) this.options.tracePropagationTargets = A.tracingOrigins;
            if (this._collectWebVitals = kCA.startTrackingWebVitals(), this._interactionIdToRouteNameMapping = {}, this.options.enableInp) kCA.startTrackingINP(this._interactionIdToRouteNameMapping, this.options.interactionsSampleRate);
            if (this.options.enableLongTask) kCA.startTrackingLongTasks();
            if (this.options._experiments.enableInteractions) kCA.startTrackingInteractions();
            this._latestRoute = {
                name: void 0,
                context: void 0
            }
        }
        setupOnce(A, Q) {
            this._getCurrentHub = Q;
            let G = Q().getClient(),
                Z = G && G.getOptions(),
                {
                    routingInstrumentation: Y,
                    startTransactionOnLocationChange: J,
                    startTransactionOnPageLoad: X,
                    markBackgroundTransactions: I,
                    traceFetch: W,
                    traceXHR: K,
                    shouldCreateSpanForRequest: V,
                    enableHTTPTimings: H,
                    _experiments: D
                } = this.options,
                F = Z && Z.tracePropagationTargets,
                E = F || this.options.tracePropagationTargets;
            if (ic.DEBUG_BUILD && this._hasSetTracePropagationTargets && F) Dh.logger.warn("[Tracing] The `tracePropagationTargets` option was set in the BrowserTracing integration and top level `Sentry.init`. The top level `Sentry.init` value is being used.");
            if (Y((z) => {
                    let $ = this._createRouteTransaction(z);
                    return this.options._experiments.onStartRouteTransaction && this.options._experiments.onStartRouteTransaction($, z, Q), $
                }, X, J), I) jw4.registerBackgroundTabDetection();
            if (D.enableInteractions) this._registerInteractionListener();
            if (this.options.enableInp) this._registerInpInteractionListener();
            VGQ.instrumentOutgoingRequests({
                traceFetch: W,
                traceXHR: K,
                tracePropagationTargets: E,
                shouldCreateSpanForRequest: V,
                enableHTTPTimings: H
            })
        }
        _createRouteTransaction(A) {
            if (!this._getCurrentHub) {
                ic.DEBUG_BUILD && Dh.logger.warn(`[Tracing] Did not create ${A.op} transaction because _getCurrentHub is invalid.`);
                return
            }
            let Q = this._getCurrentHub(),
                {
                    beforeNavigate: B,
                    idleTimeout: G,
                    finalTimeout: Z,
                    heartbeatInterval: Y
                } = this.options,
                J = A.op === "pageload",
                X;
            if (J) {
                let H = J ? aL1("sentry-trace") : "",
                    D = J ? aL1("baggage") : void 0,
                    {
                        traceId: F,
                        dsc: E,
                        parentSpanId: z,
                        sampled: $
                    } = Dh.propagationContextFromHeaders(H, D);
                X = {
                    traceId: F,
                    parentSpanId: z,
                    parentSampled: $,
                    ...A,
                    metadata: {
                        ...A.metadata,
                        dynamicSamplingContext: E
                    },
                    trimEnd: !0
                }
            } else X = {
                trimEnd: !0,
                ...A
            };
            let I = typeof B === "function" ? B(X) : X,
                W = I === void 0 ? {
                    ...X,
                    sampled: !1
                } : I;
            if (W.metadata = W.name !== X.name ? {
                    ...W.metadata,
                    source: "custom"
                } : W.metadata, this._latestRoute.name = W.name, this._latestRoute.context = W, W.sampled === !1) ic.DEBUG_BUILD && Dh.logger.log(`[Tracing] Will not send ${W.op} transaction because of beforeNavigate.`);
            ic.DEBUG_BUILD && Dh.logger.log(`[Tracing] Starting ${W.op} transaction on scope`);
            let {
                location: K
            } = fe.WINDOW, V = $j.startIdleTransaction(Q, W, G, Z, !0, {
                location: K
            }, Y, J);
            if (J) {
                if (fe.WINDOW.document) {
                    if (fe.WINDOW.document.addEventListener("readystatechange", () => {
                            if (["interactive", "complete"].includes(fe.WINDOW.document.readyState)) V.sendAutoFinishSignal()
                        }), ["interactive", "complete"].includes(fe.WINDOW.document.readyState)) V.sendAutoFinishSignal()
                }
            }
            return V.registerBeforeFinishCallback((H) => {
                this._collectWebVitals(), kCA.addPerformanceEntries(H)
            }), V
        }
        _registerInteractionListener() {
            let A, Q = () => {
                let {
                    idleTimeout: B,
                    finalTimeout: G,
                    heartbeatInterval: Z
                } = this.options, Y = "ui.action.click", J = $j.getActiveTransaction();
                if (J && J.op && ["navigation", "pageload"].includes(J.op)) {
                    ic.DEBUG_BUILD && Dh.logger.warn("[Tracing] Did not create ui.action.click transaction because a pageload or navigation transaction is in progress.");
                    return
                }
                if (A) A.setFinishReason("interactionInterrupted"), A.end(), A = void 0;
                if (!this._getCurrentHub) {
                    ic.DEBUG_BUILD && Dh.logger.warn("[Tracing] Did not create ui.action.click transaction because _getCurrentHub is invalid.");
                    return
                }
                if (!this._latestRoute.name) {
                    ic.DEBUG_BUILD && Dh.logger.warn("[Tracing] Did not create ui.action.click transaction because _latestRouteName is missing.");
                    return
                }
                let X = this._getCurrentHub(),
                    {
                        location: I
                    } = fe.WINDOW,
                    W = {
                        name: this._latestRoute.name,
                        op: "ui.action.click",
                        trimEnd: !0,
                        data: {
                            [$j.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: this._latestRoute.context ? Sw4(this._latestRoute.context) : "url"
                        }
                    };
                A = $j.startIdleTransaction(X, W, B, G, !0, {
                    location: I
                }, Z)
            };
            ["click"].forEach((B) => {
                if (fe.WINDOW.document) addEventListener(B, Q, {
                    once: !1,
                    capture: !0
                })
            })
        }
        _registerInpInteractionListener() {
            let A = ({
                entries: Q
            }) => {
                let B = $j.getClient(),
                    G = B !== void 0 && B.getIntegrationByName !== void 0 ? B.getIntegrationByName("Replay") : void 0,
                    Z = G !== void 0 ? G.getReplayId() : void 0,
                    Y = $j.getActiveTransaction(),
                    J = $j.getCurrentScope(),
                    X = J !== void 0 ? J.getUser() : void 0;
                Q.forEach((I) => {
                    if (xw4(I)) {
                        let W = I.interactionId;
                        if (W === void 0) return;
                        let K = this._interactionIdToRouteNameMapping[W],
                            V = I.duration,
                            H = I.startTime,
                            D = Object.keys(this._interactionIdToRouteNameMapping),
                            F = D.length > 0 ? D.reduce((E, z) => {
                                return this._interactionIdToRouteNameMapping[E].duration < this._interactionIdToRouteNameMapping[z].duration ? E : z
                            }) : void 0;
                        if (I.entryType === "first-input") {
                            if (D.map((z) => this._interactionIdToRouteNameMapping[z]).some((z) => {
                                    return z.duration === V && z.startTime === H
                                })) return
                        }
                        if (!W) return;
                        if (K) K.duration = Math.max(K.duration, V);
                        else if (D.length < KGQ || F === void 0 || V > this._interactionIdToRouteNameMapping[F].duration) {
                            let E = this._latestRoute.name,
                                z = this._latestRoute.context;
                            if (E && z) {
                                if (F && Object.keys(this._interactionIdToRouteNameMapping).length >= KGQ) delete this._interactionIdToRouteNameMapping[F];
                                this._interactionIdToRouteNameMapping[W] = {
                                    routeName: E,
                                    duration: V,
                                    parentContext: z,
                                    user: X,
                                    activeTransaction: Y,
                                    replayId: Z,
                                    startTime: H
                                }
                            }
                        }
                    }
                })
            };
            WGQ.addPerformanceInstrumentationHandler("event", A), WGQ.addPerformanceInstrumentationHandler("first-input", A)
        }
    }

    function aL1(A) {
        let Q = Dh.getDomElement(`meta[name=${A}]`);
        return Q ? Q.getAttribute("content") : void 0
    }

    function Sw4(A) {
        let Q = A.attributes && A.attributes[$j.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE],
            B = A.data && A.data[$j.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE],
            G = A.metadata && A.metadata.source;
        return Q || B || G
    }

    function xw4(A) {
        return "duration" in A
    }
    FGQ.BROWSER_TRACING_INTEGRATION_ID = HGQ;
    FGQ.BrowserTracing = DGQ;
    FGQ.getMetaContent = aL1
});
