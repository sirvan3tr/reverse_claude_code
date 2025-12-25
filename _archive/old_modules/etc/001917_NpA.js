var NpA = U((YGQ) => {
    Object.defineProperty(YGQ, "__esModule", {
        value: !0
    });
    var zj = G6(),
        Cj = CQ(),
        Dw4 = iL1(),
        Fw4 = b5A(),
        Ew4 = aq(),
        qpA = ["localhost", /^\/(?!\/)/],
        nL1 = {
            traceFetch: !0,
            traceXHR: !0,
            enableHTTPTimings: !0,
            tracingOrigins: qpA,
            tracePropagationTargets: qpA
        };

    function zw4(A) {
        let {
            traceFetch: Q,
            traceXHR: B,
            tracePropagationTargets: G,
            tracingOrigins: Z,
            shouldCreateSpanForRequest: Y,
            enableHTTPTimings: J
        } = {
            traceFetch: nL1.traceFetch,
            traceXHR: nL1.traceXHR,
            ...A
        }, X = typeof Y === "function" ? Y : (K) => !0, I = (K) => BGQ(K, G || Z), W = {};
        if (Q) Cj.addFetchInstrumentationHandler((K) => {
            let V = Dw4.instrumentFetchRequest(K, X, I, W);
            if (V) {
                let H = ZGQ(K.fetchData.url),
                    D = H ? Cj.parseUrl(H).host : void 0;
                V.setAttributes({
                    "http.url": H,
                    "server.address": D
                })
            }
            if (J && V) AGQ(V)
        });
        if (B) Cj.addXhrInstrumentationHandler((K) => {
            let V = GGQ(K, X, I, W);
            if (J && V) AGQ(V)
        })
    }

    function Cw4(A) {
        return A.entryType === "resource" && "initiatorType" in A && typeof A.nextHopProtocol === "string" && (A.initiatorType === "fetch" || A.initiatorType === "xmlhttprequest")
    }

    function AGQ(A) {
        let {
            url: Q
        } = zj.spanToJSON(A).data || {};
        if (!Q || typeof Q !== "string") return;
        let B = Fw4.addPerformanceInstrumentationHandler("resource", ({
            entries: G
        }) => {
            G.forEach((Z) => {
                if (Cw4(Z) && Z.name.endsWith(Q)) $w4(Z).forEach((J) => A.setAttribute(...J)), setTimeout(B)
            })
        })
    }

    function QGQ(A) {
        let Q = "unknown",
            B = "unknown",
            G = "";
        for (let Z of A) {
            if (Z === "/") {
                [Q, B] = A.split("/");
                break
            }
            if (!isNaN(Number(Z))) {
                Q = G === "h" ? "http" : G, B = A.split(G)[1];
                break
            }
            G += Z
        }
        if (G === A) Q = G;
        return {
            name: Q,
            version: B
        }
    }

    function rx(A = 0) {
        return ((Cj.browserPerformanceTimeOrigin || performance.timeOrigin) + A) / 1000
    }

    function $w4(A) {
        let {
            name: Q,
            version: B
        } = QGQ(A.nextHopProtocol), G = [];
        if (G.push(["network.protocol.version", B], ["network.protocol.name", Q]), !Cj.browserPerformanceTimeOrigin) return G;
        return [...G, ["http.request.redirect_start", rx(A.redirectStart)],
            ["http.request.fetch_start", rx(A.fetchStart)],
            ["http.request.domain_lookup_start", rx(A.domainLookupStart)],
            ["http.request.domain_lookup_end", rx(A.domainLookupEnd)],
            ["http.request.connect_start", rx(A.connectStart)],
            ["http.request.secure_connection_start", rx(A.secureConnectionStart)],
            ["http.request.connection_end", rx(A.connectEnd)],
            ["http.request.request_start", rx(A.requestStart)],
            ["http.request.response_start", rx(A.responseStart)],
            ["http.request.response_end", rx(A.responseEnd)]
        ]
    }

    function BGQ(A, Q) {
        return Cj.stringMatchesSomePattern(A, Q || qpA)
    }

    function GGQ(A, Q, B, G) {
        let Z = A.xhr,
            Y = Z && Z[Cj.SENTRY_XHR_DATA_KEY];
        if (!zj.hasTracingEnabled() || !Z || Z.__sentry_own_request__ || !Y) return;
        let J = Q(Y.url);
        if (A.endTimestamp && J) {
            let D = Z.__sentry_xhr_span_id__;
            if (!D) return;
            let F = G[D];
            if (F && Y.status_code !== void 0) zj.setHttpStatus(F, Y.status_code), F.end(), delete G[D];
            return
        }
        let X = zj.getCurrentScope(),
            I = zj.getIsolationScope(),
            W = ZGQ(Y.url),
            K = W ? Cj.parseUrl(W).host : void 0,
            V = J ? zj.startInactiveSpan({
                name: `${Y.method} ${Y.url}`,
                onlyIfParent: !0,
                attributes: {
                    type: "xhr",
                    "http.method": Y.method,
                    "http.url": W,
                    url: Y.url,
                    "server.address": K,
                    [zj.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.http.browser"
                },
                op: "http.client"
            }) : void 0;
        if (V) Z.__sentry_xhr_span_id__ = V.spanContext().spanId, G[Z.__sentry_xhr_span_id__] = V;
        let H = zj.getClient();
        if (Z.setRequestHeader && B(Y.url) && H) {
            let {
                traceId: D,
                spanId: F,
                sampled: E,
                dsc: z
            } = {
                ...I.getPropagationContext(),
                ...X.getPropagationContext()
            }, $ = V ? zj.spanToTraceHeader(V) : Cj.generateSentryTraceHeader(D, F, E), L = Cj.dynamicSamplingContextToSentryBaggageHeader(z || (V ? zj.getDynamicSamplingContextFromSpan(V) : zj.getDynamicSamplingContextFromClient(D, H, X)));
            Uw4(Z, $, L)
        }
        return V
    }

    function Uw4(A, Q, B) {
        try {
            if (A.setRequestHeader("sentry-trace", Q), B) A.setRequestHeader(Cj.BAGGAGE_HEADER_NAME, B)
        } catch (G) {}
    }

    function ZGQ(A) {
        try {
            return new URL(A, Ew4.WINDOW.location.origin).href
        } catch (Q) {
            return
        }
    }
    YGQ.DEFAULT_TRACE_PROPAGATION_TARGETS = qpA;
    YGQ.defaultRequestInstrumentationOptions = nL1;
    YGQ.extractNetworkProtocol = QGQ;
    YGQ.instrumentOutgoingRequests = zw4;
    YGQ.shouldAttachHeaders = BGQ;
    YGQ.xhrCallback = GGQ
});
