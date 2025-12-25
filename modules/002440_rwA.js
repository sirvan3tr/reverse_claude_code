var rwA = U((Z1G, PpQ) => {
    var {
        makeNetworkError: uG,
        makeAppropriateNetworkError: foA,
        filterResponse: ch1,
        makeResponse: hoA,
        fromInnerResponse: MW8
    } = awA(), {
        HeadersList: zpQ
    } = A1A(), {
        Request: RW8,
        cloneRequest: _W8
    } = AZA(), al = LA("node:zlib"), {
        bytesMatch: jW8,
        makePolicyContainer: TW8,
        clonePolicyContainer: PW8,
        requestBadPort: SW8,
        TAOCheck: xW8,
        appendRequestOriginHeader: yW8,
        responseLocationURL: vW8,
        requestCurrentURL: dy,
        setRequestReferrerPolicyOnRedirect: kW8,
        tryUpgradeRequestToAPotentiallyTrustworthyURL: bW8,
        createOpaqueTimingInfo: oh1,
        appendFetchMetadata: fW8,
        corsCheck: hW8,
        crossOriginResourcePolicyCheck: gW8,
        determineRequestsReferrer: uW8,
        coarsenedSharedCurrentTime: owA,
        createDeferredPromise: mW8,
        isBlobLike: dW8,
        sameOrigin: ah1,
        isCancelled: Q1A,
        isAborted: CpQ,
        isErrorLike: pW8,
        fullyReadBody: cW8,
        readableStreamClose: lW8,
        isomorphicEncode: goA,
        urlIsLocal: iW8,
        urlIsHttpHttpsScheme: rh1,
        urlHasHttpsScheme: nW8,
        clampAndCoarsenConnectionTimingInfo: aW8,
        simpleRangeHeaderValue: oW8,
        buildContentRange: rW8,
        createInflate: sW8,
        extractMimeType: tW8
    } = KN(), {
        kState: qpQ,
        kDispatcher: eW8
    } = fl(), B1A = LA("node:assert"), {
        safelyExtractBody: sh1,
        extractBody: $pQ
    } = kGA(), {
        redirectStatusSet: NpQ,
        nullBodyStatus: LpQ,
        safeMethodsSet: AK8,
        requestBodyHeader: QK8,
        subresourceSet: BK8
    } = FwA(), GK8 = LA("node:events"), {
        Readable: ZK8,
        pipeline: YK8,
        finished: JK8
    } = LA("node:stream"), {
        addAbortListener: XK8,
        isErrored: IK8,
        isReadable: uoA,
        bufferToLowerCasedHeaderName: UpQ
    } = N3(), {
        dataURLProcessor: WK8,
        serializeAMimeType: KK8,
        minimizeSupportedMimeType: VK8
    } = vU(), {
        getGlobalDispatcher: HK8
    } = LoA(), {
        webidl: DK8
    } = BF(), {
        STATUS_CODES: FK8
    } = LA("node:http"), EK8 = ["GET", "HEAD"], zK8 = typeof __UNDICI_IS_NODE__ < "u" || typeof esbuildDetection < "u" ? "node" : "undici", lh1;
    class th1 extends GK8 {
        constructor(A) {
            super();
            this.dispatcher = A, this.connection = null, this.dump = !1, this.state = "ongoing"
        }
        terminate(A) {
            if (this.state !== "ongoing") return;
            this.state = "terminated", this.connection?.destroy(A), this.emit("terminated", A)
        }
        abort(A) {
            if (this.state !== "ongoing") return;
            if (this.state = "aborted", !A) A = new DOMException("The operation was aborted.", "AbortError");
            this.serializedAbortReason = A, this.connection?.destroy(A), this.emit("terminated", A)
        }
    }

    function CK8(A) {
        OpQ(A, "fetch")
    }

    function $K8(A, Q = void 0) {
        DK8.argumentLengthCheck(arguments, 1, "globalThis.fetch");
        let B = mW8(),
            G;
        try {
            G = new RW8(A, Q)
        } catch (K) {
            return B.reject(K), B.promise
        }
        let Z = G[qpQ];
        if (G.signal.aborted) return ih1(B, Z, null, G.signal.reason), B.promise;
        if (Z.client.globalObject?.constructor?.name === "ServiceWorkerGlobalScope") Z.serviceWorkers = "none";
        let J = null,
            X = !1,
            I = null;
        return XK8(G.signal, () => {
            X = !0, B1A(I != null), I.abort(G.signal.reason);
            let K = J?.deref();
            ih1(B, Z, K, G.signal.reason)
        }), I = RpQ({
            request: Z,
            processResponseEndOfBody: CK8,
            processResponse: (K) => {
                if (X) return;
                if (K.aborted) {
                    ih1(B, Z, J, I.serializedAbortReason);
                    return
                }
                if (K.type === "error") {
                    B.reject(TypeError("fetch failed", {
                        cause: K.error
                    }));
                    return
                }
                J = new WeakRef(MW8(K, "immutable")), B.resolve(J.deref()), B = null
            },
            dispatcher: G[eW8]
        }), B.promise
    }

    function OpQ(A, Q = "other") {
        if (A.type === "error" && A.aborted) return;
        if (!A.urlList?.length) return;
        let B = A.urlList[0],
            G = A.timingInfo,
            Z = A.cacheState;
        if (!rh1(B)) return;
        if (G === null) return;
        if (!A.timingAllowPassed) G = oh1({
            startTime: G.startTime
        }), Z = "";
        G.endTime = owA(), A.timingInfo = G, MpQ(G, B.href, Q, globalThis, Z)
    }
    var MpQ = performance.markResourceTiming;

    function ih1(A, Q, B, G) {
        if (A) A.reject(G);
        if (Q.body != null && uoA(Q.body?.stream)) Q.body.stream.cancel(G).catch((Y) => {
            if (Y.code === "ERR_INVALID_STATE") return;
            throw Y
        });
        if (B == null) return;
        let Z = B[qpQ];
        if (Z.body != null && uoA(Z.body?.stream)) Z.body.stream.cancel(G).catch((Y) => {
            if (Y.code === "ERR_INVALID_STATE") return;
            throw Y
        })
    }

    function RpQ({
        request: A,
        processRequestBodyChunkLength: Q,
        processRequestEndOfBody: B,
        processResponse: G,
        processResponseEndOfBody: Z,
        processResponseConsumeBody: Y,
        useParallelQueue: J = !1,
        dispatcher: X = HK8()
    }) {
        B1A(X);
        let I = null,
            W = !1;
        if (A.client != null) I = A.client.globalObject, W = A.client.crossOriginIsolatedCapability;
        let K = owA(W),
            V = oh1({
                startTime: K
            }),
            H = {
                controller: new th1(X),
                request: A,
                timingInfo: V,
                processRequestBodyChunkLength: Q,
                processRequestEndOfBody: B,
                processResponse: G,
                processResponseConsumeBody: Y,
                processResponseEndOfBody: Z,
                taskDestination: I,
                crossOriginIsolatedCapability: W
            };
        if (B1A(!A.body || A.body.stream), A.window === "client") A.window = A.client?.globalObject?.constructor?.name === "Window" ? A.client : "no-window";
        if (A.origin === "client") A.origin = A.client.origin;
        if (A.policyContainer === "client")
            if (A.client != null) A.policyContainer = PW8(A.client.policyContainer);
            else A.policyContainer = TW8();
        if (!A.headersList.contains("accept", !0)) A.headersList.append("accept", "*/*", !0);
        if (!A.headersList.contains("accept-language", !0)) A.headersList.append("accept-language", "*", !0);
        if (A.priority === null);
        if (BK8.has(A.destination));
        return _pQ(H).catch((D) => {
            H.controller.terminate(D)
        }), H.controller
    }
    async function _pQ(A, Q = !1) {
        let B = A.request,
            G = null;
        if (B.localURLsOnly && !iW8(dy(B))) G = uG("local URLs only");
        if (bW8(B), SW8(B) === "blocked") G = uG("bad port");
        if (B.referrerPolicy === "") B.referrerPolicy = B.policyContainer.referrerPolicy;
        if (B.referrer !== "no-referrer") B.referrer = uW8(B);
        if (G === null) G = await (async () => {
            let Y = dy(B);
            if (ah1(Y, B.url) && B.responseTainting === "basic" || Y.protocol === "data:" || (B.mode === "navigate" || B.mode === "websocket")) return B.responseTainting = "basic", await wpQ(A);
            if (B.mode === "same-origin") return uG('request mode cannot be "same-origin"');
            if (B.mode === "no-cors") {
                if (B.redirect !== "follow") return uG('redirect mode cannot be "follow" for "no-cors" request');
                return B.responseTainting = "opaque", await wpQ(A)
            }
            if (!rh1(dy(B))) return uG("URL scheme must be a HTTP(S) scheme");
            return B.responseTainting = "cors", await jpQ(A)
        })();
        if (Q) return G;
        if (G.status !== 0 && !G.internalResponse) {
            if (B.responseTainting === "cors");
            if (B.responseTainting === "basic") G = ch1(G, "basic");
            else if (B.responseTainting === "cors") G = ch1(G, "cors");
            else if (B.responseTainting === "opaque") G = ch1(G, "opaque");
            else B1A(!1)
        }
        let Z = G.status === 0 ? G : G.internalResponse;
        if (Z.urlList.length === 0) Z.urlList.push(...B.urlList);
        if (!B.timingAllowFailed) G.timingAllowPassed = !0;
        if (G.type === "opaque" && Z.status === 206 && Z.rangeRequested && !B.headers.contains("range", !0)) G = Z = uG();
        if (G.status !== 0 && (B.method === "HEAD" || B.method === "CONNECT" || LpQ.includes(Z.status))) Z.body = null, A.controller.dump = !0;
        if (B.integrity) {
            let Y = (X) => nh1(A, uG(X));
            if (B.responseTainting === "opaque" || G.body == null) {
                Y(G.error);
                return
            }
            let J = (X) => {
                if (!jW8(X, B.integrity)) {
                    Y("integrity mismatch");
                    return
                }
                G.body = sh1(X)[0], nh1(A, G)
            };
            await cW8(G.body, J, Y)
        } else nh1(A, G)
    }

    function wpQ(A) {
        if (Q1A(A) && A.request.redirectCount === 0) return Promise.resolve(foA(A));
        let {
            request: Q
        } = A, {
            protocol: B
        } = dy(Q);
        switch (B) {
            case "about:":
                return Promise.resolve(uG("about scheme is not supported"));
            case "blob:": {
                if (!lh1) lh1 = LA("node:buffer").resolveObjectURL;
                let G = dy(Q);
                if (G.search.length !== 0) return Promise.resolve(uG("NetworkError when attempting to fetch resource."));
                let Z = lh1(G.toString());
                if (Q.method !== "GET" || !dW8(Z)) return Promise.resolve(uG("invalid method"));
                let Y = hoA(),
                    J = Z.size,
                    X = goA(`${J}`),
                    I = Z.type;
                if (!Q.headersList.contains("range", !0)) {
                    let W = $pQ(Z);
                    Y.statusText = "OK", Y.body = W[0], Y.headersList.set("content-length", X, !0), Y.headersList.set("content-type", I, !0)
                } else {
                    Y.rangeRequested = !0;
                    let W = Q.headersList.get("range", !0),
                        K = oW8(W, !0);
                    if (K === "failure") return Promise.resolve(uG("failed to fetch the data URL"));
                    let {
                        rangeStartValue: V,
                        rangeEndValue: H
                    } = K;
                    if (V === null) V = J - H, H = V + H - 1;
                    else {
                        if (V >= J) return Promise.resolve(uG("Range start is greater than the blob's size."));
                        if (H === null || H >= J) H = J - 1
                    }
                    let D = Z.slice(V, H, I),
                        F = $pQ(D);
                    Y.body = F[0];
                    let E = goA(`${D.size}`),
                        z = rW8(V, H, J);
                    Y.status = 206, Y.statusText = "Partial Content", Y.headersList.set("content-length", E, !0), Y.headersList.set("content-type", I, !0), Y.headersList.set("content-range", z, !0)
                }
                return Promise.resolve(Y)
            }
            case "data:": {
                let G = dy(Q),
                    Z = WK8(G);
                if (Z === "failure") return Promise.resolve(uG("failed to fetch the data URL"));
                let Y = KK8(Z.mimeType);
                return Promise.resolve(hoA({
                    statusText: "OK",
                    headersList: [
                        ["content-type", {
                            name: "Content-Type",
                            value: Y
                        }]
                    ],
                    body: sh1(Z.body)[0]
                }))
            }
            case "file:":
                return Promise.resolve(uG("not implemented... yet..."));
            case "http:":
            case "https:":
                return jpQ(A).catch((G) => uG(G));
            default:
                return Promise.resolve(uG("unknown scheme"))
        }
    }

    function UK8(A, Q) {
        if (A.request.done = !0, A.processResponseDone != null) queueMicrotask(() => A.processResponseDone(Q))
    }

    function nh1(A, Q) {
        let B = A.timingInfo,
            G = () => {
                let Y = Date.now();
                if (A.request.destination === "document") A.controller.fullTimingInfo = B;
                A.controller.reportTimingSteps = () => {
                    if (A.request.url.protocol !== "https:") return;
                    B.endTime = Y;
                    let {
                        cacheState: X,
                        bodyInfo: I
                    } = Q;
                    if (!Q.timingAllowPassed) B = oh1(B), X = "";
                    let W = 0;
                    if (A.request.mode !== "navigator" || !Q.hasCrossOriginRedirects) {
                        W = Q.status;
                        let K = tW8(Q.headersList);
                        if (K !== "failure") I.contentType = VK8(K)
                    }
                    if (A.request.initiatorType != null) MpQ(B, A.request.url.href, A.request.initiatorType, globalThis, X, I, W)
                };
                let J = () => {
                    if (A.request.done = !0, A.processResponseEndOfBody != null) queueMicrotask(() => A.processResponseEndOfBody(Q));
                    if (A.request.initiatorType != null) A.controller.reportTimingSteps()
                };
                queueMicrotask(() => J())
            };
        if (A.processResponse != null) queueMicrotask(() => {
            A.processResponse(Q), A.processResponse = null
        });
        let Z = Q.type === "error" ? Q : Q.internalResponse ?? Q;
        if (Z.body == null) G();
        else JK8(Z.body.stream, () => {
            G()
        })
    }
    async function jpQ(A) {
        let Q = A.request,
            B = null,
            G = null,
            Z = A.timingInfo;
        if (Q.serviceWorkers === "all");
        if (B === null) {
            if (Q.redirect === "follow") Q.serviceWorkers = "none";
            if (G = B = await TpQ(A), Q.responseTainting === "cors" && hW8(Q, B) === "failure") return uG("cors failure");
            if (xW8(Q, B) === "failure") Q.timingAllowFailed = !0
        }
        if ((Q.responseTainting === "opaque" || B.type === "opaque") && gW8(Q.origin, Q.client, Q.destination, G) === "blocked") return uG("blocked");
        if (NpQ.has(G.status)) {
            if (Q.redirect !== "manual") A.controller.connection.destroy(void 0, !1);
            if (Q.redirect === "error") B = uG("unexpected redirect");
            else if (Q.redirect === "manual") B = G;
            else if (Q.redirect === "follow") B = await wK8(A, B);
            else B1A(!1)
        }
        return B.timingInfo = Z, B
    }

    function wK8(A, Q) {
        let B = A.request,
            G = Q.internalResponse ? Q.internalResponse : Q,
            Z;
        try {
            if (Z = vW8(G, dy(B).hash), Z == null) return Q
        } catch (J) {
            return Promise.resolve(uG(J))
        }
        if (!rh1(Z)) return Promise.resolve(uG("URL scheme must be a HTTP(S) scheme"));
        if (B.redirectCount === 20) return Promise.resolve(uG("redirect count exceeded"));
        if (B.redirectCount += 1, B.mode === "cors" && (Z.username || Z.password) && !ah1(B, Z)) return Promise.resolve(uG('cross origin not allowed for request mode "cors"'));
        if (B.responseTainting === "cors" && (Z.username || Z.password)) return Promise.resolve(uG('URL cannot contain credentials for request mode "cors"'));
        if (G.status !== 303 && B.body != null && B.body.source == null) return Promise.resolve(uG());
        if ([301, 302].includes(G.status) && B.method === "POST" || G.status === 303 && !EK8.includes(B.method)) {
            B.method = "GET", B.body = null;
            for (let J of QK8) B.headersList.delete(J)
        }
        if (!ah1(dy(B), Z)) B.headersList.delete("authorization", !0), B.headersList.delete("proxy-authorization", !0), B.headersList.delete("cookie", !0), B.headersList.delete("host", !0);
        if (B.body != null) B1A(B.body.source != null), B.body = sh1(B.body.source)[0];
        let Y = A.timingInfo;
        if (Y.redirectEndTime = Y.postRedirectStartTime = owA(A.crossOriginIsolatedCapability), Y.redirectStartTime === 0) Y.redirectStartTime = Y.startTime;
        return B.urlList.push(Z), kW8(B, G), _pQ(A, !0)
    }
    async function TpQ(A, Q = !1, B = !1) {
        let G = A.request,
            Z = null,
            Y = null,
            J = null,
            X = null,
            I = !1;
        if (G.window === "no-window" && G.redirect === "error") Z = A, Y = G;
        else Y = _W8(G), Z = {
            ...A
        }, Z.request = Y;
        let W = G.credentials === "include" || G.credentials === "same-origin" && G.responseTainting === "basic",
            K = Y.body ? Y.body.length : null,
            V = null;
        if (Y.body == null && ["POST", "PUT"].includes(Y.method)) V = "0";
        if (K != null) V = goA(`${K}`);
        if (V != null) Y.headersList.append("content-length", V, !0);
        if (K != null && Y.keepalive);
        if (Y.referrer instanceof URL) Y.headersList.append("referer", goA(Y.referrer.href), !0);
        if (yW8(Y), fW8(Y), !Y.headersList.contains("user-agent", !0)) Y.headersList.append("user-agent", zK8);
        if (Y.cache === "default" && (Y.headersList.contains("if-modified-since", !0) || Y.headersList.contains("if-none-match", !0) || Y.headersList.contains("if-unmodified-since", !0) || Y.headersList.contains("if-match", !0) || Y.headersList.contains("if-range", !0))) Y.cache = "no-store";
        if (Y.cache === "no-cache" && !Y.preventNoCacheCacheControlHeaderModification && !Y.headersList.contains("cache-control", !0)) Y.headersList.append("cache-control", "max-age=0", !0);
        if (Y.cache === "no-store" || Y.cache === "reload") {
            if (!Y.headersList.contains("pragma", !0)) Y.headersList.append("pragma", "no-cache", !0);
            if (!Y.headersList.contains("cache-control", !0)) Y.headersList.append("cache-control", "no-cache", !0)
        }
        if (Y.headersList.contains("range", !0)) Y.headersList.append("accept-encoding", "identity", !0);
        if (!Y.headersList.contains("accept-encoding", !0))
            if (nW8(dy(Y))) Y.headersList.append("accept-encoding", "br, gzip, deflate", !0);
            else Y.headersList.append("accept-encoding", "gzip, deflate", !0);
        if (Y.headersList.delete("host", !0), X == null) Y.cache = "no-store";
        if (Y.cache !== "no-store" && Y.cache !== "reload");
        if (J == null) {
            if (Y.cache === "only-if-cached") return uG("only if cached");
            let H = await qK8(Z, W, B);
            if (!AK8.has(Y.method) && H.status >= 200 && H.status <= 399);
            if (I && H.status === 304);
            if (J == null) J = H
        }
        if (J.urlList = [...Y.urlList], Y.headersList.contains("range", !0)) J.rangeRequested = !0;
        if (J.requestIncludesCredentials = W, J.status === 407) {
            if (G.window === "no-window") return uG();
            if (Q1A(A)) return foA(A);
            return uG("proxy authentication required")
        }
        if (J.status === 421 && !B && (G.body == null || G.body.source != null)) {
            if (Q1A(A)) return foA(A);
            A.controller.connection.destroy(), J = await TpQ(A, Q, !0)
        }
        return J
    }
    async function qK8(A, Q = !1, B = !1) {
        B1A(!A.controller.connection || A.controller.connection.destroyed), A.controller.connection = {
            abort: null,
            destroyed: !1,
            destroy(F, E = !0) {
                if (!this.destroyed) {
                    if (this.destroyed = !0, E) this.abort?.(F ?? new DOMException("The operation was aborted.", "AbortError"))
                }
            }
        };
        let G = A.request,
            Z = null,
            Y = A.timingInfo;
        if (!0) G.cache = "no-store";
        let X = B ? "yes" : "no";
        if (G.mode === "websocket");
        let I = null;
        if (G.body == null && A.processRequestEndOfBody) queueMicrotask(() => A.processRequestEndOfBody());
        else if (G.body != null) {
            let F = async function*($) {
                if (Q1A(A)) return;
                yield $, A.processRequestBodyChunkLength?.($.byteLength)
            }, E = () => {
                if (Q1A(A)) return;
                if (A.processRequestEndOfBody) A.processRequestEndOfBody()
            }, z = ($) => {
                if (Q1A(A)) return;
                if ($.name === "AbortError") A.controller.abort();
                else A.controller.terminate($)
            };
            I = async function*() {
                try {
                    for await (let $ of G.body.stream) yield* F($);
                    E()
                } catch ($) {
                    z($)
                }
            }()
        }
        try {
            let {
                body: F,
                status: E,
                statusText: z,
                headersList: $,
                socket: L
            } = await D({
                body: I
            });
            if (L) Z = hoA({
                status: E,
                statusText: z,
                headersList: $,
                socket: L
            });
            else {
                let N = F[Symbol.asyncIterator]();
                A.controller.next = () => N.next(), Z = hoA({
                    status: E,
                    statusText: z,
                    headersList: $
                })
            }
        } catch (F) {
            if (F.name === "AbortError") return A.controller.connection.destroy(), foA(A, F);
            return uG(F)
        }
        let W = async () => {
            await A.controller.resume()
        }, K = (F) => {
            if (!Q1A(A)) A.controller.abort(F)
        }, V = new ReadableStream({
            async start(F) {
                A.controller.controller = F
            },
            async pull(F) {
                await W(F)
            },
            async cancel(F) {
                await K(F)
            },
            type: "bytes"
        });
        Z.body = {
            stream: V,
            source: null,
            length: null
        }, A.controller.onAborted = H, A.controller.on("terminated", H), A.controller.resume = async () => {
            while (!0) {
                let F, E;
                try {
                    let {
                        done: $,
                        value: L
                    } = await A.controller.next();
                    if (CpQ(A)) break;
                    F = $ ? void 0 : L
                } catch ($) {
                    if (A.controller.ended && !Y.encodedBodySize) F = void 0;
                    else F = $, E = !0
                }
                if (F === void 0) {
                    lW8(A.controller.controller), UK8(A, Z);
                    return
                }
                if (Y.decodedBodySize += F?.byteLength ?? 0, E) {
                    A.controller.terminate(F);
                    return
                }
                let z = new Uint8Array(F);
                if (z.byteLength) A.controller.controller.enqueue(z);
                if (IK8(V)) {
                    A.controller.terminate();
                    return
                }
                if (A.controller.controller.desiredSize <= 0) return
            }
        };

        function H(F) {
            if (CpQ(A)) {
                if (Z.aborted = !0, uoA(V)) A.controller.controller.error(A.controller.serializedAbortReason)
            } else if (uoA(V)) A.controller.controller.error(TypeError("terminated", {
                cause: pW8(F) ? F : void 0
            }));
            A.controller.connection.destroy()
        }
        return Z;

        function D({
            body: F
        }) {
            let E = dy(G),
                z = A.controller.dispatcher;
            return new Promise(($, L) => z.dispatch({
                path: E.pathname + E.search,
                origin: E.origin,
                method: G.method,
                body: z.isMockActive ? G.body && (G.body.source || G.body.stream) : F,
                headers: G.headersList.entries,
                maxRedirections: 0,
                upgrade: G.mode === "websocket" ? "websocket" : void 0
            }, {
                body: null,
                abort: null,
                onConnect(N) {
                    let {
                        connection: M
                    } = A.controller;
                    if (Y.finalConnectionTimingInfo = aW8(void 0, Y.postRedirectStartTime, A.crossOriginIsolatedCapability), M.destroyed) N(new DOMException("The operation was aborted.", "AbortError"));
                    else A.controller.on("terminated", N), this.abort = M.abort = N;
                    Y.finalNetworkRequestStartTime = owA(A.crossOriginIsolatedCapability)
                },
                onResponseStarted() {
                    Y.finalNetworkResponseStartTime = owA(A.crossOriginIsolatedCapability)
                },
                onHeaders(N, M, R, j) {
                    if (N < 200) return;
                    let P = [],
                        b = "",
                        S = new zpQ;
                    for (let v = 0; v < M.length; v += 2) S.append(UpQ(M[v]), M[v + 1].toString("latin1"), !0);
                    let u = S.get("content-encoding", !0);
                    if (u) P = u.toLowerCase().split(",").map((v) => v.trim());
                    b = S.get("location", !0), this.body = new ZK8({
                        read: R
                    });
                    let g = [],
                        s = b && G.redirect === "follow" && NpQ.has(N);
                    if (P.length !== 0 && G.method !== "HEAD" && G.method !== "CONNECT" && !LpQ.includes(N) && !s)
                        for (let v = P.length - 1; v >= 0; --v) {
                            let d = P[v];
                            if (d === "x-gzip" || d === "gzip") g.push(al.createGunzip({
                                flush: al.constants.Z_SYNC_FLUSH,
                                finishFlush: al.constants.Z_SYNC_FLUSH
                            }));
                            else if (d === "deflate") g.push(sW8({
                                flush: al.constants.Z_SYNC_FLUSH,
                                finishFlush: al.constants.Z_SYNC_FLUSH
                            }));
                            else if (d === "br") g.push(al.createBrotliDecompress({
                                flush: al.constants.BROTLI_OPERATION_FLUSH,
                                finishFlush: al.constants.BROTLI_OPERATION_FLUSH
                            }));
                            else {
                                g.length = 0;
                                break
                            }
                        }
                    let c = this.onError.bind(this);
                    return $({
                        status: N,
                        statusText: j,
                        headersList: S,
                        body: g.length ? YK8(this.body, ...g, (v) => {
                            if (v) this.onError(v)
                        }).on("error", c) : this.body.on("error", c)
                    }), !0
                },
                onData(N) {
                    if (A.controller.dump) return;
                    let M = N;
                    return Y.encodedBodySize += M.byteLength, this.body.push(M)
                },
                onComplete() {
                    if (this.abort) A.controller.off("terminated", this.abort);
                    if (A.controller.onAborted) A.controller.off("terminated", A.controller.onAborted);
                    A.controller.ended = !0, this.body.push(null)
                },
                onError(N) {
                    if (this.abort) A.controller.off("terminated", this.abort);
                    this.body?.destroy(N), A.controller.terminate(N), L(N)
                },
                onUpgrade(N, M, R) {
                    if (N !== 101) return;
                    let j = new zpQ;
                    for (let P = 0; P < M.length; P += 2) j.append(UpQ(M[P]), M[P + 1].toString("latin1"), !0);
                    return $({
                        status: N,
                        statusText: FK8[N],
                        headersList: j,
                        socket: R
                    }), !0
                }
            }))
        }
    }
    PpQ.exports = {
        fetch: $K8,
        Fetch: th1,
        fetching: RpQ,
        finalizeAndReportTiming: OpQ
    }
});
