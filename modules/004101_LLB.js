var LLB = U((dwG, NLB) => {
    var {
        create: MY3,
        defineProperty: LOA,
        getOwnPropertyDescriptor: RY3,
        getOwnPropertyNames: _Y3,
        getPrototypeOf: jY3
    } = Object, TY3 = Object.prototype.hasOwnProperty, mH = (A, Q) => LOA(A, "name", {
        value: Q,
        configurable: !0
    }), PY3 = (A, Q) => {
        for (var B in Q) LOA(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, KLB = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of _Y3(Q))
                if (!TY3.call(A, Z) && Z !== B) LOA(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = RY3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, SY3 = (A, Q, B) => (B = A != null ? MY3(jY3(A)) : {}, KLB(Q || !A || !A.__esModule ? LOA(B, "default", {
        value: A,
        enumerable: !0
    }) : B, A)), xY3 = (A) => KLB(LOA({}, "__esModule", {
        value: !0
    }), A), VLB = {};
    PY3(VLB, {
        DEFAULT_REQUEST_TIMEOUT: () => fY3,
        NodeHttp2Handler: () => dY3,
        NodeHttpHandler: () => hY3,
        streamCollector: () => cY3
    });
    NLB.exports = xY3(VLB);
    var HLB = aa1(),
        DLB = XLB(),
        No1 = LA("http"),
        Lo1 = LA("https"),
        yY3 = ["ECONNRESET", "EPIPE", "ETIMEDOUT"],
        FLB = mH((A) => {
            let Q = {};
            for (let B of Object.keys(A)) {
                let G = A[B];
                Q[B] = Array.isArray(G) ? G.join(",") : G
            }
            return Q
        }, "getTransformedHeaders"),
        vY3 = mH((A, Q, B = 0) => {
            if (!B) return;
            let G = setTimeout(() => {
                A.destroy(), Q(Object.assign(Error(`Socket timed out without establishing a connection within ${B} ms`), {
                    name: "TimeoutError"
                }))
            }, B);
            A.on("socket", (Z) => {
                if (Z.connecting) Z.on("connect", () => {
                    clearTimeout(G)
                });
                else clearTimeout(G)
            })
        }, "setConnectionTimeout"),
        kY3 = mH((A, {
            keepAlive: Q,
            keepAliveMsecs: B
        }) => {
            if (Q !== !0) return;
            A.on("socket", (G) => {
                G.setKeepAlive(Q, B || 0)
            })
        }, "setSocketKeepAlive"),
        bY3 = mH((A, Q, B = 0) => {
            A.setTimeout(B, () => {
                A.destroy(), Q(Object.assign(Error(`Connection timed out after ${B} ms`), {
                    name: "TimeoutError"
                }))
            })
        }, "setSocketTimeout"),
        ELB = LA("stream"),
        ILB = 1000;
    async function Oo1(A, Q, B = ILB) {
        let G = Q.headers ?? {},
            Z = G.Expect || G.expect,
            Y = -1,
            J = !1;
        if (Z === "100-continue") await Promise.race([new Promise((X) => {
            Y = Number(setTimeout(X, Math.max(ILB, B)))
        }), new Promise((X) => {
            A.on("continue", () => {
                clearTimeout(Y), X()
            }), A.on("error", () => {
                J = !0, clearTimeout(Y), X()
            })
        })]);
        if (!J) zLB(A, Q.body)
    }
    mH(Oo1, "writeRequestBody");

    function zLB(A, Q) {
        if (Q instanceof ELB.Readable) {
            Q.pipe(A);
            return
        }
        if (Q) {
            if (Buffer.isBuffer(Q) || typeof Q === "string") {
                A.end(Q);
                return
            }
            let B = Q;
            if (typeof B === "object" && B.buffer && typeof B.byteOffset === "number" && typeof B.byteLength === "number") {
                A.end(Buffer.from(B.buffer, B.byteOffset, B.byteLength));
                return
            }
            A.end(Buffer.from(Q));
            return
        }
        A.end()
    }
    mH(zLB, "writeBody");
    var fY3 = 0,
        CLB = class A {
            constructor(Q) {
                this.socketWarningTimestamp = 0, this.metadata = {
                    handlerProtocol: "http/1.1"
                }, this.configProvider = new Promise((B, G) => {
                    if (typeof Q === "function") Q().then((Z) => {
                        B(this.resolveDefaultConfig(Z))
                    }).catch(G);
                    else B(this.resolveDefaultConfig(Q))
                })
            }
            static create(Q) {
                if (typeof(Q == null ? void 0 : Q.handle) === "function") return Q;
                return new A(Q)
            }
            static checkSocketUsage(Q, B) {
                var G, Z;
                let {
                    sockets: Y,
                    requests: J,
                    maxSockets: X
                } = Q;
                if (typeof X !== "number" || X === 1 / 0) return B;
                let I = 15000;
                if (Date.now() - I < B) return B;
                if (Y && J)
                    for (let W in Y) {
                        let K = ((G = Y[W]) == null ? void 0 : G.length) ?? 0,
                            V = ((Z = J[W]) == null ? void 0 : Z.length) ?? 0;
                        if (K >= X && V >= 2 * X) return console.warn("@smithy/node-http-handler:WARN", `socket usage at capacity=${K} and ${V} additional requests are enqueued.`, "See https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html", "or increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config."), Date.now()
                    }
                return B
            }
            resolveDefaultConfig(Q) {
                let {
                    requestTimeout: B,
                    connectionTimeout: G,
                    socketTimeout: Z,
                    httpAgent: Y,
                    httpsAgent: J
                } = Q || {}, X = !0, I = 50;
                return {
                    connectionTimeout: G,
                    requestTimeout: B ?? Z,
                    httpAgent: (() => {
                        if (Y instanceof No1.Agent || typeof(Y == null ? void 0 : Y.destroy) === "function") return Y;
                        return new No1.Agent({
                            keepAlive: !0,
                            maxSockets: 50,
                            ...Y
                        })
                    })(),
                    httpsAgent: (() => {
                        if (J instanceof Lo1.Agent || typeof(J == null ? void 0 : J.destroy) === "function") return J;
                        return new Lo1.Agent({
                            keepAlive: !0,
                            maxSockets: 50,
                            ...J
                        })
                    })()
                }
            }
            destroy() {
                var Q, B, G, Z;
                (B = (Q = this.config) == null ? void 0 : Q.httpAgent) == null || B.destroy(), (Z = (G = this.config) == null ? void 0 : G.httpsAgent) == null || Z.destroy()
            }
            async handle(Q, {
                abortSignal: B
            } = {}) {
                if (!this.config) this.config = await this.configProvider;
                let G;
                return new Promise((Z, Y) => {
                    let J = void 0,
                        X = mH(async (L) => {
                            await J, clearTimeout(G), Z(L)
                        }, "resolve"),
                        I = mH(async (L) => {
                            await J, Y(L)
                        }, "reject");
                    if (!this.config) throw Error("Node HTTP request handler config is not resolved");
                    if (B == null ? void 0 : B.aborted) {
                        let L = Error("Request aborted");
                        L.name = "AbortError", I(L);
                        return
                    }
                    let W = Q.protocol === "https:",
                        K = W ? this.config.httpsAgent : this.config.httpAgent;
                    G = setTimeout(() => {
                        this.socketWarningTimestamp = A.checkSocketUsage(K, this.socketWarningTimestamp)
                    }, this.config.socketAcquisitionWarningTimeout ?? (this.config.requestTimeout ?? 2000) + (this.config.connectionTimeout ?? 1000));
                    let V = (0, DLB.buildQueryString)(Q.query || {}),
                        H = void 0;
                    if (Q.username != null || Q.password != null) {
                        let L = Q.username ?? "",
                            N = Q.password ?? "";
                        H = `${L}:${N}`
                    }
                    let D = Q.path;
                    if (V) D += `?${V}`;
                    if (Q.fragment) D += `#${Q.fragment}`;
                    let F = {
                            headers: Q.headers,
                            host: Q.hostname,
                            method: Q.method,
                            path: D,
                            port: Q.port,
                            agent: K,
                            auth: H
                        },
                        z = (W ? Lo1.request : No1.request)(F, (L) => {
                            let N = new HLB.HttpResponse({
                                statusCode: L.statusCode || -1,
                                reason: L.statusMessage,
                                headers: FLB(L.headers),
                                body: L
                            });
                            X({
                                response: N
                            })
                        });
                    if (z.on("error", (L) => {
                            if (yY3.includes(L.code)) I(Object.assign(L, {
                                name: "TimeoutError"
                            }));
                            else I(L)
                        }), vY3(z, I, this.config.connectionTimeout), bY3(z, I, this.config.requestTimeout), B) B.onabort = () => {
                        z.abort();
                        let L = Error("Request aborted");
                        L.name = "AbortError", I(L)
                    };
                    let $ = F.agent;
                    if (typeof $ === "object" && "keepAlive" in $) kY3(z, {
                        keepAlive: $.keepAlive,
                        keepAliveMsecs: $.keepAliveMsecs
                    });
                    J = Oo1(z, Q, this.config.requestTimeout).catch(Y)
                })
            }
            updateHttpClientConfig(Q, B) {
                this.config = void 0, this.configProvider = this.configProvider.then((G) => {
                    return {
                        ...G,
                        [Q]: B
                    }
                })
            }
            httpHandlerConfigs() {
                return this.config ?? {}
            }
        };
    mH(CLB, "NodeHttpHandler");
    var hY3 = CLB,
        WLB = LA("http2"),
        gY3 = SY3(LA("http2")),
        $LB = class {
            constructor(Q) {
                this.sessions = [], this.sessions = Q ?? []
            }
            poll() {
                if (this.sessions.length > 0) return this.sessions.shift()
            }
            offerLast(Q) {
                this.sessions.push(Q)
            }
            contains(Q) {
                return this.sessions.includes(Q)
            }
            remove(Q) {
                this.sessions = this.sessions.filter((B) => B !== Q)
            } [Symbol.iterator]() {
                return this.sessions[Symbol.iterator]()
            }
            destroy(Q) {
                for (let B of this.sessions)
                    if (B === Q) {
                        if (!B.destroyed) B.destroy()
                    }
            }
        };
    mH($LB, "NodeHttp2ConnectionPool");
    var uY3 = $LB,
        ULB = class {
            constructor(Q) {
                if (this.sessionCache = new Map, this.config = Q, this.config.maxConcurrency && this.config.maxConcurrency <= 0) throw RangeError("maxConcurrency must be greater than zero.")
            }
            lease(Q, B) {
                let G = this.getUrlString(Q),
                    Z = this.sessionCache.get(G);
                if (Z) {
                    let I = Z.poll();
                    if (I && !this.config.disableConcurrency) return I
                }
                let Y = gY3.default.connect(G);
                if (this.config.maxConcurrency) Y.settings({
                    maxConcurrentStreams: this.config.maxConcurrency
                }, (I) => {
                    if (I) throw Error("Fail to set maxConcurrentStreams to " + this.config.maxConcurrency + "when creating new session for " + Q.destination.toString())
                });
                Y.unref();
                let J = mH(() => {
                    Y.destroy(), this.deleteSession(G, Y)
                }, "destroySessionCb");
                if (Y.on("goaway", J), Y.on("error", J), Y.on("frameError", J), Y.on("close", () => this.deleteSession(G, Y)), B.requestTimeout) Y.setTimeout(B.requestTimeout, J);
                let X = this.sessionCache.get(G) || new uY3;
                return X.offerLast(Y), this.sessionCache.set(G, X), Y
            }
            deleteSession(Q, B) {
                let G = this.sessionCache.get(Q);
                if (!G) return;
                if (!G.contains(B)) return;
                G.remove(B), this.sessionCache.set(Q, G)
            }
            release(Q, B) {
                var G;
                let Z = this.getUrlString(Q);
                (G = this.sessionCache.get(Z)) == null || G.offerLast(B)
            }
            destroy() {
                for (let [Q, B] of this.sessionCache) {
                    for (let G of B) {
                        if (!G.destroyed) G.destroy();
                        B.remove(G)
                    }
                    this.sessionCache.delete(Q)
                }
            }
            setMaxConcurrentStreams(Q) {
                if (this.config.maxConcurrency && this.config.maxConcurrency <= 0) throw RangeError("maxConcurrentStreams must be greater than zero.");
                this.config.maxConcurrency = Q
            }
            setDisableConcurrentStreams(Q) {
                this.config.disableConcurrency = Q
            }
            getUrlString(Q) {
                return Q.destination.toString()
            }
        };
    mH(ULB, "NodeHttp2ConnectionManager");
    var mY3 = ULB,
        wLB = class A {
            constructor(Q) {
                this.metadata = {
                    handlerProtocol: "h2"
                }, this.connectionManager = new mY3({}), this.configProvider = new Promise((B, G) => {
                    if (typeof Q === "function") Q().then((Z) => {
                        B(Z || {})
                    }).catch(G);
                    else B(Q || {})
                })
            }
            static create(Q) {
                if (typeof(Q == null ? void 0 : Q.handle) === "function") return Q;
                return new A(Q)
            }
            destroy() {
                this.connectionManager.destroy()
            }
            async handle(Q, {
                abortSignal: B
            } = {}) {
                if (!this.config) {
                    if (this.config = await this.configProvider, this.connectionManager.setDisableConcurrentStreams(this.config.disableConcurrentStreams || !1), this.config.maxConcurrentStreams) this.connectionManager.setMaxConcurrentStreams(this.config.maxConcurrentStreams)
                }
                let {
                    requestTimeout: G,
                    disableConcurrentStreams: Z
                } = this.config;
                return new Promise((Y, J) => {
                    var X;
                    let I = !1,
                        W = void 0,
                        K = mH(async (S) => {
                            await W, Y(S)
                        }, "resolve"),
                        V = mH(async (S) => {
                            await W, J(S)
                        }, "reject");
                    if (B == null ? void 0 : B.aborted) {
                        I = !0;
                        let S = Error("Request aborted");
                        S.name = "AbortError", V(S);
                        return
                    }
                    let {
                        hostname: H,
                        method: D,
                        port: F,
                        protocol: E,
                        query: z
                    } = Q, $ = "";
                    if (Q.username != null || Q.password != null) {
                        let S = Q.username ?? "",
                            u = Q.password ?? "";
                        $ = `${S}:${u}@`
                    }
                    let L = `${E}//${$}${H}${F?`:${F}`:""}`,
                        N = {
                            destination: new URL(L)
                        },
                        M = this.connectionManager.lease(N, {
                            requestTimeout: (X = this.config) == null ? void 0 : X.sessionTimeout,
                            disableConcurrentStreams: Z || !1
                        }),
                        R = mH((S) => {
                            if (Z) this.destroySession(M);
                            I = !0, V(S)
                        }, "rejectWithDestroy"),
                        j = (0, DLB.buildQueryString)(z || {}),
                        P = Q.path;
                    if (j) P += `?${j}`;
                    if (Q.fragment) P += `#${Q.fragment}`;
                    let b = M.request({
                        ...Q.headers,
                        [WLB.constants.HTTP2_HEADER_PATH]: P,
                        [WLB.constants.HTTP2_HEADER_METHOD]: D
                    });
                    if (M.ref(), b.on("response", (S) => {
                            let u = new HLB.HttpResponse({
                                statusCode: S[":status"] || -1,
                                headers: FLB(S),
                                body: b
                            });
                            if (I = !0, K({
                                    response: u
                                }), Z) M.close(), this.connectionManager.deleteSession(L, M)
                        }), G) b.setTimeout(G, () => {
                        b.close();
                        let S = Error(`Stream timed out because of no activity for ${G} ms`);
                        S.name = "TimeoutError", R(S)
                    });
                    if (B) B.onabort = () => {
                        b.close();
                        let S = Error("Request aborted");
                        S.name = "AbortError", R(S)
                    };
                    b.on("frameError", (S, u, g) => {
                        R(Error(`Frame type id ${S} in stream id ${g} has failed with code ${u}.`))
                    }), b.on("error", R), b.on("aborted", () => {
                        R(Error(`HTTP/2 stream is abnormally aborted in mid-communication with result code ${b.rstCode}.`))
                    }), b.on("close", () => {
                        if (M.unref(), Z) M.destroy();
                        if (!I) R(Error("Unexpected error: http2 request did not get a response"))
                    }), W = Oo1(b, Q, G)
                })
            }
            updateHttpClientConfig(Q, B) {
                this.config = void 0, this.configProvider = this.configProvider.then((G) => {
                    return {
                        ...G,
                        [Q]: B
                    }
                })
            }
            httpHandlerConfigs() {
                return this.config ?? {}
            }
            destroySession(Q) {
                if (!Q.destroyed) Q.destroy()
            }
        };
    mH(wLB, "NodeHttp2Handler");
    var dY3 = wLB,
        qLB = class extends ELB.Writable {
            constructor() {
                super(...arguments);
                this.bufferedBytes = []
            }
            _write(Q, B, G) {
                this.bufferedBytes.push(Q), G()
            }
        };
    mH(qLB, "Collector");
    var pY3 = qLB,
        cY3 = mH((A) => new Promise((Q, B) => {
            let G = new pY3;
            A.pipe(G), A.on("error", (Z) => {
                G.end(), B(Z)
            }), G.on("error", B), G.on("finish", function() {
                let Z = new Uint8Array(Buffer.concat(this.bufferedBytes));
                Q(Z)
            })
        }), "streamCollector")
});
