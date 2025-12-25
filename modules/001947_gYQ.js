var gYQ = U((hYQ) => {
    var {
        _optionalChain: npA
    } = CQ();
    Object.defineProperty(hYQ, "__esModule", {
        value: !0
    });
    var wH = G6(),
        d5A = CQ(),
        lM4 = uCA(),
        apA = FO1(),
        iM4 = $O1(),
        fYQ = bYQ();

    function nM4() {
        return function(Q, B, G) {
            let Z = npA([wH.getClient, "call", (K) => K(), "optionalAccess", (K) => K.getOptions, "call", (K) => K()]);
            if (!Z || Z.instrumenter !== "sentry" || npA([Q, "access", (K) => K.method, "optionalAccess", (K) => K.toUpperCase, "call", (K) => K()]) === "OPTIONS" || npA([Q, "access", (K) => K.method, "optionalAccess", (K) => K.toUpperCase, "call", (K) => K()]) === "HEAD") return G();
            let Y = Q.headers && d5A.isString(Q.headers["sentry-trace"]) ? Q.headers["sentry-trace"] : void 0,
                J = npA([Q, "access", (K) => K.headers, "optionalAccess", (K) => K.baggage]);
            if (!wH.hasTracingEnabled(Z)) return G();
            let [X, I] = d5A.extractPathForTransaction(Q, {
                path: !0,
                method: !0
            }), W = wH.continueTrace({
                sentryTrace: Y,
                baggage: J
            }, (K) => wH.startTransaction({
                name: X,
                op: "http.server",
                origin: "auto.http.node.tracingHandler",
                ...K,
                data: {
                    [wH.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: I
                },
                metadata: {
                    ...K.metadata,
                    request: Q
                }
            }, {
                request: d5A.extractRequestData(Q)
            }));
            wH.getCurrentScope().setSpan(W), B.__sentry_transaction = W, B.once("finish", () => {
                setImmediate(() => {
                    d5A.addRequestDataToTransaction(W, Q), wH.setHttpStatus(W, B.statusCode), W.end()
                })
            }), G()
        }
    }

    function aM4(A = {}) {
        let Q;
        if ("include" in A) Q = {
            include: A.include
        };
        else {
            let {
                ip: B,
                request: G,
                transaction: Z,
                user: Y
            } = A;
            if (B || G || Z || Y) Q = {
                include: d5A.dropUndefinedKeys({
                    ip: B,
                    request: G,
                    transaction: Z,
                    user: Y
                })
            }
        }
        return Q
    }

    function oM4(A) {
        let Q = aM4(A),
            B = wH.getClient();
        if (B && apA.isAutoSessionTrackingEnabled(B)) {
            B.initSessionFlusher();
            let G = wH.getCurrentScope();
            if (G.getSession()) G.setSession()
        }
        return function(Z, Y, J) {
            if (A && A.flushTimeout && A.flushTimeout > 0) {
                let X = Y.end;
                Y.end = function(I, W, K) {
                    wH.flush(A.flushTimeout).then(() => {
                        X.call(this, I, W, K)
                    }).then(null, (V) => {
                        lM4.DEBUG_BUILD && d5A.logger.error(V), X.call(this, I, W, K)
                    })
                }
            }
            wH.runWithAsyncContext(() => {
                let X = wH.getCurrentScope();
                X.setSDKProcessingMetadata({
                    request: Z,
                    requestDataOptionsFromExpressHandler: Q
                });
                let I = wH.getClient();
                if (apA.isAutoSessionTrackingEnabled(I)) X.setRequestSession({
                    status: "ok"
                });
                Y.once("finish", () => {
                    let W = wH.getClient();
                    if (apA.isAutoSessionTrackingEnabled(W)) setImmediate(() => {
                        if (W && W._captureRequestSession) W._captureRequestSession()
                    })
                }), J()
            })
        }
    }

    function rM4(A) {
        let Q = A.status || A.statusCode || A.status_code || A.output && A.output.statusCode;
        return Q ? parseInt(Q, 10) : 500
    }

    function sM4(A) {
        return rM4(A) >= 500
    }

    function tM4(A) {
        return function(B, G, Z, Y) {
            if ((A && A.shouldHandleError || sM4)(B)) {
                wH.withScope((X) => {
                    X.setSDKProcessingMetadata({
                        request: G
                    });
                    let I = Z.__sentry_transaction;
                    if (I && !wH.getActiveSpan()) X.setSpan(I);
                    let W = wH.getClient();
                    if (W && apA.isAutoSessionTrackingEnabled(W)) {
                        if (W._sessionFlusher !== void 0) {
                            let H = X.getRequestSession();
                            if (H && H.status !== void 0) H.status = "crashed"
                        }
                    }
                    let K = wH.captureException(B, {
                        mechanism: {
                            type: "middleware",
                            handled: !1
                        }
                    });
                    Z.sentry = K, Y(B)
                });
                return
            }
            Y(B)
        }
    }
    var eM4 = iM4.trpcMiddleware;
    hYQ.extractRequestData = fYQ.extractRequestData;
    hYQ.parseRequest = fYQ.parseRequest;
    hYQ.errorHandler = tM4;
    hYQ.requestHandler = oM4;
    hYQ.tracingHandler = nM4;
    hYQ.trpcMiddleware = eM4
});
