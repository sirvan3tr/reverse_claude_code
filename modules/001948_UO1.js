var UO1 = U((iYQ) => {
    Object.defineProperty(iYQ, "__esModule", {
        value: !0
    });
    var UU = G6(),
        mYQ = CQ();

    function uYQ(A) {
        return A && A.statusCode !== void 0
    }

    function JR4(A) {
        return A && A.error !== void 0
    }

    function XR4(A) {
        UU.captureException(A, {
            mechanism: {
                type: "hapi",
                handled: !1,
                data: {
                    function: "hapiErrorPlugin"
                }
            }
        })
    }
    var dYQ = {
            name: "SentryHapiErrorPlugin",
            version: UU.SDK_VERSION,
            register: async function(A) {
                A.events.on("request", (B, G) => {
                    let Z = UU.getActiveTransaction();
                    if (JR4(G)) XR4(G.error);
                    if (Z) Z.setStatus("internal_error"), Z.end()
                })
            }
        },
        pYQ = {
            name: "SentryHapiTracingPlugin",
            version: UU.SDK_VERSION,
            register: async function(A) {
                let Q = A;
                Q.ext("onPreHandler", (B, G) => {
                    let Z = UU.continueTrace({
                        sentryTrace: B.headers["sentry-trace"] || void 0,
                        baggage: B.headers.baggage || void 0
                    }, (Y) => {
                        return UU.startTransaction({
                            ...Y,
                            op: "hapi.request",
                            name: B.route.path,
                            description: `${B.route.method} ${B.path}`
                        })
                    });
                    return UU.getCurrentScope().setSpan(Z), G.continue
                }), Q.ext("onPreResponse", (B, G) => {
                    let Z = UU.getActiveTransaction();
                    if (B.response && uYQ(B.response) && Z) {
                        let Y = B.response;
                        Y.header("sentry-trace", UU.spanToTraceHeader(Z));
                        let J = mYQ.dynamicSamplingContextToSentryBaggageHeader(UU.getDynamicSamplingContextFromSpan(Z));
                        if (J) Y.header("baggage", J)
                    }
                    return G.continue
                }), Q.ext("onPostHandler", (B, G) => {
                    let Z = UU.getActiveTransaction();
                    if (Z) {
                        if (B.response && uYQ(B.response)) UU.setHttpStatus(Z, B.response.statusCode);
                        Z.end()
                    }
                    return G.continue
                })
            }
        },
        cYQ = "Hapi",
        IR4 = (A = {}) => {
            let Q = A.server;
            return {
                name: cYQ,
                setupOnce() {
                    if (!Q) return;
                    mYQ.fill(Q, "start", (B) => {
                        return async function() {
                            return await this.register(pYQ), await this.register(dYQ), B.apply(this)
                        }
                    })
                }
            }
        },
        lYQ = UU.defineIntegration(IR4),
        WR4 = UU.convertIntegrationFnToClass(cYQ, lYQ);
    iYQ.Hapi = WR4;
    iYQ.hapiErrorPlugin = dYQ;
    iYQ.hapiIntegration = lYQ;
    iYQ.hapiTracingPlugin = pYQ
});
