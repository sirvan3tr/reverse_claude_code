var SpA = U((yZQ) => {
    var {
        _optionalChain: h5A
    } = CQ();
    Object.defineProperty(yZQ, "__esModule", {
        value: !0
    });
    var _E = G6(),
        sq = CQ(),
        JO1 = uCA(),
        RL4 = he(),
        mCA = TZQ(),
        _L4 = (A = {}) => {
            let {
                breadcrumbs: Q,
                tracing: B,
                shouldCreateSpanForRequest: G
            } = A, Z = {
                breadcrumbs: Q,
                tracing: B === !1 ? !1 : sq.dropUndefinedKeys({
                    enableIfHasTracingEnabled: B === !0 ? void 0 : !0,
                    shouldCreateSpanForRequest: G
                })
            };
            return new me(Z)
        },
        jL4 = _E.defineIntegration(_L4);
    class me {
        static __initStatic() {
            this.id = "Http"
        }
        __init() {
            this.name = me.id
        }
        constructor(A = {}) {
            me.prototype.__init.call(this), this._breadcrumbs = typeof A.breadcrumbs > "u" ? !0 : A.breadcrumbs, this._tracing = !A.tracing ? void 0 : A.tracing === !0 ? {} : A.tracing
        }
        setupOnce(A, Q) {
            let B = h5A([Q, "call", (I) => I(), "access", (I) => I.getClient, "call", (I) => I(), "optionalAccess", (I) => I.getOptions, "call", (I) => I()]),
                G = SZQ(this._tracing, B);
            if (!this._breadcrumbs && !G) return;
            if (B && B.instrumenter !== "sentry") {
                JO1.DEBUG_BUILD && sq.logger.log("HTTP Integration is skipped because of instrumenter configuration.");
                return
            }
            let Z = xZQ(G, this._tracing, B),
                Y = h5A([B, "optionalAccess", (I) => I.tracePropagationTargets]) || h5A([this, "access", (I) => I._tracing, "optionalAccess", (I) => I.tracePropagationTargets]),
                J = LA("http"),
                X = PZQ(J, this._breadcrumbs, Z, Y);
            if (sq.fill(J, "get", X), sq.fill(J, "request", X), RL4.NODE_VERSION.major > 8) {
                let I = LA("https"),
                    W = PZQ(I, this._breadcrumbs, Z, Y);
                sq.fill(I, "get", W), sq.fill(I, "request", W)
            }
        }
    }
    me.__initStatic();

    function PZQ(A, Q, B, G) {
        let Z = new sq.LRUMap(100),
            Y = new sq.LRUMap(100),
            J = (W) => {
                if (B === void 0) return !0;
                let K = Z.get(W);
                if (K !== void 0) return K;
                let V = B(W);
                return Z.set(W, V), V
            },
            X = (W) => {
                if (G === void 0) return !0;
                let K = Y.get(W);
                if (K !== void 0) return K;
                let V = sq.stringMatchesSomePattern(W, G);
                return Y.set(W, V), V
            };

        function I(W, K, V, H) {
            if (!_E.getCurrentHub().getIntegration(me)) return;
            _E.addBreadcrumb({
                category: "http",
                data: {
                    status_code: H && H.statusCode,
                    ...K
                },
                type: "http"
            }, {
                event: W,
                request: V,
                response: H
            })
        }
        return function(K) {
            return function(...H) {
                let D = mCA.normalizeRequestArgs(A, H),
                    F = D[0],
                    E = mCA.extractRawUrl(F),
                    z = mCA.extractUrl(F),
                    $ = _E.getClient();
                if (_E.isSentryRequestUrl(z, $)) return K.apply(A, D);
                let L = _E.getCurrentScope(),
                    N = _E.getIsolationScope(),
                    M = _E.getActiveSpan(),
                    R = PL4(z, F),
                    j = J(E) ? h5A([M, "optionalAccess", (P) => P.startChild, "call", (P) => P({
                        op: "http.client",
                        origin: "auto.http.node.http",
                        description: `${R["http.method"]} ${R.url}`,
                        data: R
                    })]) : void 0;
                if ($ && X(E)) {
                    let {
                        traceId: P,
                        spanId: b,
                        sampled: S,
                        dsc: u
                    } = {
                        ...N.getPropagationContext(),
                        ...L.getPropagationContext()
                    }, g = j ? _E.spanToTraceHeader(j) : sq.generateSentryTraceHeader(P, b, S), s = sq.dynamicSamplingContextToSentryBaggageHeader(u || (j ? _E.getDynamicSamplingContextFromSpan(j) : _E.getDynamicSamplingContextFromClient(P, $, L)));
                    TL4(F, z, g, s)
                } else JO1.DEBUG_BUILD && sq.logger.log(`[Tracing] Not adding sentry-trace header to outgoing request (${z}) due to mismatching tracePropagationTargets option.`);
                return K.apply(A, D).once("response", function(P) {
                    let b = this;
                    if (Q) I("response", R, b, P);
                    if (j) {
                        if (P.statusCode) _E.setHttpStatus(j, P.statusCode);
                        j.updateName(mCA.cleanSpanDescription(_E.spanToJSON(j).description || "", F, b) || ""), j.end()
                    }
                }).once("error", function() {
                    let P = this;
                    if (Q) I("error", R, P);
                    if (j) _E.setHttpStatus(j, 500), j.updateName(mCA.cleanSpanDescription(_E.spanToJSON(j).description || "", F, P) || ""), j.end()
                })
            }
        }
    }

    function TL4(A, Q, B, G) {
        if ((A.headers || {})["sentry-trace"]) return;
        JO1.DEBUG_BUILD && sq.logger.log(`[Tracing] Adding sentry-trace header ${B} to outgoing request to "${Q}": `), A.headers = {
            ...A.headers,
            "sentry-trace": B,
            ...G && G.length > 0 && {
                baggage: SL4(A, G)
            }
        }
    }

    function PL4(A, Q) {
        let B = Q.method || "GET",
            G = {
                url: A,
                "http.method": B
            };
        if (Q.hash) G["http.fragment"] = Q.hash.substring(1);
        if (Q.search) G["http.query"] = Q.search.substring(1);
        return G
    }

    function SL4(A, Q) {
        if (!A.headers || !A.headers.baggage) return Q;
        else if (!Q) return A.headers.baggage;
        else if (Array.isArray(A.headers.baggage)) return [...A.headers.baggage, Q];
        return [A.headers.baggage, Q]
    }

    function SZQ(A, Q) {
        return A === void 0 ? !1 : A.enableIfHasTracingEnabled ? _E.hasTracingEnabled(Q) : !0
    }

    function xZQ(A, Q, B) {
        return A ? h5A([Q, "optionalAccess", (Z) => Z.shouldCreateSpanForRequest]) || h5A([B, "optionalAccess", (Z) => Z.shouldCreateSpanForRequest]) : () => !1
    }
    yZQ.Http = me;
    yZQ._getShouldCreateSpanForRequest = xZQ;
    yZQ._shouldCreateSpans = SZQ;
    yZQ.httpIntegration = jL4
});
