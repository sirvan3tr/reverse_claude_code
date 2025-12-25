var ppA = U((HYQ) => {
    var {
        _optionalChain: dpA
    } = CQ();
    Object.defineProperty(HYQ, "__esModule", {
        value: !0
    });
    var IK = G6(),
        de = CQ(),
        bO4 = he();
    HYQ.ChannelName = void 0;
    (function(A) {
        A.RequestCreate = "undici:request:create";
        let B = "undici:request:headers";
        A.RequestEnd = B;
        let G = "undici:request:error";
        A.RequestError = G
    })(HYQ.ChannelName || (HYQ.ChannelName = {}));
    var fO4 = (A) => {
            return new $U(A)
        },
        hO4 = IK.defineIntegration(fO4);
    class $U {
        static __initStatic() {
            this.id = "Undici"
        }
        __init() {
            this.name = $U.id
        }
        __init2() {
            this._createSpanUrlMap = new de.LRUMap(100)
        }
        __init3() {
            this._headersUrlMap = new de.LRUMap(100)
        }
        constructor(A = {}) {
            $U.prototype.__init.call(this), $U.prototype.__init2.call(this), $U.prototype.__init3.call(this), $U.prototype.__init4.call(this), $U.prototype.__init5.call(this), $U.prototype.__init6.call(this), this._options = {
                breadcrumbs: A.breadcrumbs === void 0 ? !0 : A.breadcrumbs,
                tracing: A.tracing,
                shouldCreateSpanForRequest: A.shouldCreateSpanForRequest
            }
        }
        setupOnce(A) {
            if (bO4.NODE_VERSION.major < 16) return;
            let Q;
            try {
                Q = LA("diagnostics_channel")
            } catch (B) {}
            if (!Q || !Q.subscribe) return;
            Q.subscribe(HYQ.ChannelName.RequestCreate, this._onRequestCreate), Q.subscribe(HYQ.ChannelName.RequestEnd, this._onRequestEnd), Q.subscribe(HYQ.ChannelName.RequestError, this._onRequestError)
        }
        _shouldCreateSpan(A) {
            if (this._options.tracing === !1 || this._options.tracing === void 0 && !IK.hasTracingEnabled()) return !1;
            if (this._options.shouldCreateSpanForRequest === void 0) return !0;
            let Q = this._createSpanUrlMap.get(A);
            if (Q !== void 0) return Q;
            let B = this._options.shouldCreateSpanForRequest(A);
            return this._createSpanUrlMap.set(A, B), B
        }
        __init4() {
            this._onRequestCreate = (A) => {
                if (!dpA([IK.getClient, "call", (K) => K(), "optionalAccess", (K) => K.getIntegration, "call", (K) => K($U)])) return;
                let {
                    request: Q
                } = A, B = Q.origin ? Q.origin.toString() + Q.path : Q.path, G = IK.getClient();
                if (!G) return;
                if (IK.isSentryRequestUrl(B, G) || Q.__sentry_span__ !== void 0) return;
                let Z = G.getOptions(),
                    Y = IK.getCurrentScope(),
                    J = IK.getIsolationScope(),
                    X = IK.getActiveSpan(),
                    I = this._shouldCreateSpan(B) ? uO4(X, Q, B) : void 0;
                if (I) Q.__sentry_span__ = I;
                if (((K) => {
                        if (Z.tracePropagationTargets === void 0) return !0;
                        let V = this._headersUrlMap.get(K);
                        if (V !== void 0) return V;
                        let H = de.stringMatchesSomePattern(K, Z.tracePropagationTargets);
                        return this._headersUrlMap.set(K, H), H
                    })(B)) {
                    let {
                        traceId: K,
                        spanId: V,
                        sampled: H,
                        dsc: D
                    } = {
                        ...J.getPropagationContext(),
                        ...Y.getPropagationContext()
                    }, F = I ? IK.spanToTraceHeader(I) : de.generateSentryTraceHeader(K, V, H), E = de.dynamicSamplingContextToSentryBaggageHeader(D || (I ? IK.getDynamicSamplingContextFromSpan(I) : IK.getDynamicSamplingContextFromClient(K, G, Y)));
                    gO4(Q, F, E)
                }
            }
        }
        __init5() {
            this._onRequestEnd = (A) => {
                if (!dpA([IK.getClient, "call", (Y) => Y(), "optionalAccess", (Y) => Y.getIntegration, "call", (Y) => Y($U)])) return;
                let {
                    request: Q,
                    response: B
                } = A, G = Q.origin ? Q.origin.toString() + Q.path : Q.path;
                if (IK.isSentryRequestUrl(G, IK.getClient())) return;
                let Z = Q.__sentry_span__;
                if (Z) IK.setHttpStatus(Z, B.statusCode), Z.end();
                if (this._options.breadcrumbs) IK.addBreadcrumb({
                    category: "http",
                    data: {
                        method: Q.method,
                        status_code: B.statusCode,
                        url: G
                    },
                    type: "http"
                }, {
                    event: "response",
                    request: Q,
                    response: B
                })
            }
        }
        __init6() {
            this._onRequestError = (A) => {
                if (!dpA([IK.getClient, "call", (Z) => Z(), "optionalAccess", (Z) => Z.getIntegration, "call", (Z) => Z($U)])) return;
                let {
                    request: Q
                } = A, B = Q.origin ? Q.origin.toString() + Q.path : Q.path;
                if (IK.isSentryRequestUrl(B, IK.getClient())) return;
                let G = Q.__sentry_span__;
                if (G) G.setStatus("internal_error"), G.end();
                if (this._options.breadcrumbs) IK.addBreadcrumb({
                    category: "http",
                    data: {
                        method: Q.method,
                        url: B
                    },
                    level: "error",
                    type: "http"
                }, {
                    event: "error",
                    request: Q
                })
            }
        }
    }
    $U.__initStatic();

    function gO4(A, Q, B) {
        let G;
        if (Array.isArray(A.headers)) G = A.headers.some((Z) => Z === "sentry-trace");
        else G = A.headers.split(`\r
`).some((Y) => Y.startsWith("sentry-trace:"));
        if (G) return;
        if (A.addHeader("sentry-trace", Q), B) A.addHeader("baggage", B)
    }

    function uO4(A, Q, B) {
        let G = de.parseUrl(B),
            Z = Q.method || "GET",
            Y = {
                "http.method": Z
            };
        if (G.search) Y["http.query"] = G.search;
        if (G.hash) Y["http.fragment"] = G.hash;
        return dpA([A, "optionalAccess", (J) => J.startChild, "call", (J) => J({
            op: "http.client",
            origin: "auto.http.node.undici",
            description: `${Z} ${de.getSanitizedUrlString(G)}`,
            data: Y
        })])
    }
    HYQ.Undici = $U;
    HYQ.nativeNodeFetchintegration = hO4
});
