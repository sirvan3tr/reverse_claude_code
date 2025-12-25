var QN = U((ju4) => {
    var tHQ = lHQ(),
        eHQ = aHQ(),
        AlA = LA("http"),
        QlA = LA("https"),
        ADQ = LA("stream"),
        TR1 = LA("http2"),
        Cu4 = ["ECONNRESET", "EPIPE", "ETIMEDOUT"],
        QDQ = (A) => {
            let Q = {};
            for (let B of Object.keys(A)) {
                let G = A[B];
                Q[B] = Array.isArray(G) ? G.join(",") : G
            }
            return Q
        },
        HC = {
            setTimeout: (A, Q) => setTimeout(A, Q),
            clearTimeout: (A) => clearTimeout(A)
        },
        oHQ = 1000,
        $u4 = (A, Q, B = 0) => {
            if (!B) return -1;
            let G = (Z) => {
                let Y = HC.setTimeout(() => {
                        A.destroy(), Q(Object.assign(Error(`@smithy/node-http-handler - the request socket did not establish a connection with the server within the configured timeout of ${B} ms.`), {
                            name: "TimeoutError"
                        }))
                    }, B - Z),
                    J = (X) => {
                        if (X?.connecting) X.on("connect", () => {
                            HC.clearTimeout(Y)
                        });
                        else HC.clearTimeout(Y)
                    };
                if (A.socket) J(A.socket);
                else A.on("socket", J)
            };
            if (B < 2000) return G(0), 0;
            return HC.setTimeout(G.bind(null, oHQ), oHQ)
        },
        Uu4 = (A, Q, B = 0, G, Z) => {
            if (B) return HC.setTimeout(() => {
                let Y = `@smithy/node-http-handler - [${G?"ERROR":"WARN"}] a request has exceeded the configured ${B} ms requestTimeout.`;
                if (G) {
                    let J = Object.assign(Error(Y), {
                        name: "TimeoutError",
                        code: "ETIMEDOUT"
                    });
                    A.destroy(J), Q(J)
                } else Y += " Init client requestHandler with throwOnRequestTimeout=true to turn this into an error.", Z?.warn?.(Y)
            }, B);
            return -1
        },
        wu4 = 3000,
        qu4 = (A, {
            keepAlive: Q,
            keepAliveMsecs: B
        }, G = wu4) => {
            if (Q !== !0) return -1;
            let Z = () => {
                if (A.socket) A.socket.setKeepAlive(Q, B || 0);
                else A.on("socket", (Y) => {
                    Y.setKeepAlive(Q, B || 0)
                })
            };
            if (G === 0) return Z(), 0;
            return HC.setTimeout(Z, G)
        },
        rHQ = 3000,
        Nu4 = (A, Q, B = 0) => {
            let G = (Z) => {
                let Y = B - Z,
                    J = () => {
                        A.destroy(), Q(Object.assign(Error(`@smithy/node-http-handler - the request socket timed out after ${B} ms of inactivity (configured by client requestHandler).`), {
                            name: "TimeoutError"
                        }))
                    };
                if (A.socket) A.socket.setTimeout(Y, J), A.on("close", () => A.socket?.removeListener("timeout", J));
                else A.setTimeout(Y, J)
            };
            if (0 < B && B < 6000) return G(0), 0;
            return HC.setTimeout(G.bind(null, B === 0 ? 0 : rHQ), rHQ)
        },
        sHQ = 6000;
    async function BDQ(A, Q, B = sHQ, G = !1) {
        let Z = Q.headers ?? {},
            Y = Z.Expect || Z.expect,
            J = -1,
            X = !0;
        if (!G && Y === "100-continue") X = await Promise.race([new Promise((I) => {
            J = Number(HC.setTimeout(() => I(!0), Math.max(sHQ, B)))
        }), new Promise((I) => {
            A.on("continue", () => {
                HC.clearTimeout(J), I(!0)
            }), A.on("response", () => {
                HC.clearTimeout(J), I(!1)
            }), A.on("error", () => {
                HC.clearTimeout(J), I(!1)
            })
        })]);
        if (X) Lu4(A, Q.body)
    }

    function Lu4(A, Q) {
        if (Q instanceof ADQ.Readable) {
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
    var Ou4 = 0;
    class BlA {
        config;
        configProvider;
        socketWarningTimestamp = 0;
        externalAgent = !1;
        metadata = {
            handlerProtocol: "http/1.1"
        };
        static create(A) {
            if (typeof A?.handle === "function") return A;
            return new BlA(A)
        }
        static checkSocketUsage(A, Q, B = console) {
            let {
                sockets: G,
                requests: Z,
                maxSockets: Y
            } = A;
            if (typeof Y !== "number" || Y === 1 / 0) return Q;
            let J = 15000;
            if (Date.now() - J < Q) return Q;
            if (G && Z)
                for (let X in G) {
                    let I = G[X]?.length ?? 0,
                        W = Z[X]?.length ?? 0;
                    if (I >= Y && W >= 2 * Y) return B?.warn?.(`@smithy/node-http-handler:WARN - socket usage at capacity=${I} and ${W} additional requests are enqueued.
See https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html
or increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config.`), Date.now()
                }
            return Q
        }
        constructor(A) {
            this.configProvider = new Promise((Q, B) => {
                if (typeof A === "function") A().then((G) => {
                    Q(this.resolveDefaultConfig(G))
                }).catch(B);
                else Q(this.resolveDefaultConfig(A))
            })
        }
        resolveDefaultConfig(A) {
            let {
                requestTimeout: Q,
                connectionTimeout: B,
                socketTimeout: G,
                socketAcquisitionWarningTimeout: Z,
                httpAgent: Y,
                httpsAgent: J,
                throwOnRequestTimeout: X
            } = A || {}, I = !0, W = 50;
            return {
                connectionTimeout: B,
                requestTimeout: Q,
                socketTimeout: G,
                socketAcquisitionWarningTimeout: Z,
                throwOnRequestTimeout: X,
                httpAgent: (() => {
                    if (Y instanceof AlA.Agent || typeof Y?.destroy === "function") return this.externalAgent = !0, Y;
                    return new AlA.Agent({
                        keepAlive: !0,
                        maxSockets: 50,
                        ...Y
                    })
                })(),
                httpsAgent: (() => {
                    if (J instanceof QlA.Agent || typeof J?.destroy === "function") return this.externalAgent = !0, J;
                    return new QlA.Agent({
                        keepAlive: !0,
                        maxSockets: 50,
                        ...J
                    })
                })(),
                logger: console
            }
        }
        destroy() {
            this.config?.httpAgent?.destroy(), this.config?.httpsAgent?.destroy()
        }
        async handle(A, {
            abortSignal: Q,
            requestTimeout: B
        } = {}) {
            if (!this.config) this.config = await this.configProvider;
            return new Promise((G, Z) => {
                let Y = this.config,
                    J = void 0,
                    X = [],
                    I = async (P) => {
                        await J, X.forEach(HC.clearTimeout), G(P)
                    }, W = async (P) => {
                        await J, X.forEach(HC.clearTimeout), Z(P)
                    };
                if (Q?.aborted) {
                    let P = Error("Request aborted");
                    P.name = "AbortError", W(P);
                    return
                }
                let K = A.protocol === "https:",
                    V = A.headers ?? {},
                    H = (V.Expect ?? V.expect) === "100-continue",
                    D = K ? Y.httpsAgent : Y.httpAgent;
                if (H && !this.externalAgent) D = new(K ? QlA.Agent : AlA.Agent)({
                    keepAlive: !1,
                    maxSockets: 1 / 0
                });
                X.push(HC.setTimeout(() => {
                    this.socketWarningTimestamp = BlA.checkSocketUsage(D, this.socketWarningTimestamp, Y.logger)
                }, Y.socketAcquisitionWarningTimeout ?? (Y.requestTimeout ?? 2000) + (Y.connectionTimeout ?? 1000)));
                let F = eHQ.buildQueryString(A.query || {}),
                    E = void 0;
                if (A.username != null || A.password != null) {
                    let P = A.username ?? "",
                        b = A.password ?? "";
                    E = `${P}:${b}`
                }
                let z = A.path;
                if (F) z += `?${F}`;
                if (A.fragment) z += `#${A.fragment}`;
                let $ = A.hostname ?? "";
                if ($[0] === "[" && $.endsWith("]")) $ = A.hostname.slice(1, -1);
                else $ = A.hostname;
                let L = {
                        headers: A.headers,
                        host: $,
                        method: A.method,
                        path: z,
                        port: A.port,
                        agent: D,
                        auth: E
                    },
                    M = (K ? QlA.request : AlA.request)(L, (P) => {
                        let b = new tHQ.HttpResponse({
                            statusCode: P.statusCode || -1,
                            reason: P.statusMessage,
                            headers: QDQ(P.headers),
                            body: P
                        });
                        I({
                            response: b
                        })
                    });
                if (M.on("error", (P) => {
                        if (Cu4.includes(P.code)) W(Object.assign(P, {
                            name: "TimeoutError"
                        }));
                        else W(P)
                    }), Q) {
                    let P = () => {
                        M.destroy();
                        let b = Error("Request aborted");
                        b.name = "AbortError", W(b)
                    };
                    if (typeof Q.addEventListener === "function") {
                        let b = Q;
                        b.addEventListener("abort", P, {
                            once: !0
                        }), M.once("close", () => b.removeEventListener("abort", P))
                    } else Q.onabort = P
                }
                let R = B ?? Y.requestTimeout;
                X.push($u4(M, W, Y.connectionTimeout)), X.push(Uu4(M, W, R, Y.throwOnRequestTimeout, Y.logger ?? console)), X.push(Nu4(M, W, Y.socketTimeout));
                let j = L.agent;
                if (typeof j === "object" && "keepAlive" in j) X.push(qu4(M, {
                    keepAlive: j.keepAlive,
                    keepAliveMsecs: j.keepAliveMsecs
                }));
                J = BDQ(M, A, R, this.externalAgent).catch((P) => {
                    return X.forEach(HC.clearTimeout), Z(P)
                })
            })
        }
        updateHttpClientConfig(A, Q) {
            this.config = void 0, this.configProvider = this.configProvider.then((B) => {
                return {
                    ...B,
                    [A]: Q
                }
            })
        }
        httpHandlerConfigs() {
            return this.config ?? {}
        }
    }
    class GDQ {
        sessions = [];
        constructor(A) {
            this.sessions = A ?? []
        }
        poll() {
            if (this.sessions.length > 0) return this.sessions.shift()
        }
        offerLast(A) {
            this.sessions.push(A)
        }
        contains(A) {
            return this.sessions.includes(A)
        }
        remove(A) {
            this.sessions = this.sessions.filter((Q) => Q !== A)
        } [Symbol.iterator]() {
            return this.sessions[Symbol.iterator]()
        }
        destroy(A) {
            for (let Q of this.sessions)
                if (Q === A) {
                    if (!Q.destroyed) Q.destroy()
                }
        }
    }
    class ZDQ {
        constructor(A) {
            if (this.config = A, this.config.maxConcurrency && this.config.maxConcurrency <= 0) throw RangeError("maxConcurrency must be greater than zero.")
        }
        config;
        sessionCache = new Map;
        lease(A, Q) {
            let B = this.getUrlString(A),
                G = this.sessionCache.get(B);
            if (G) {
                let X = G.poll();
                if (X && !this.config.disableConcurrency) return X
            }
            let Z = TR1.connect(B);
            if (this.config.maxConcurrency) Z.settings({
                maxConcurrentStreams: this.config.maxConcurrency
            }, (X) => {
                if (X) throw Error("Fail to set maxConcurrentStreams to " + this.config.maxConcurrency + "when creating new session for " + A.destination.toString())
            });
            Z.unref();
            let Y = () => {
                Z.destroy(), this.deleteSession(B, Z)
            };
            if (Z.on("goaway", Y), Z.on("error", Y), Z.on("frameError", Y), Z.on("close", () => this.deleteSession(B, Z)), Q.requestTimeout) Z.setTimeout(Q.requestTimeout, Y);
            let J = this.sessionCache.get(B) || new GDQ;
            return J.offerLast(Z), this.sessionCache.set(B, J), Z
        }
        deleteSession(A, Q) {
            let B = this.sessionCache.get(A);
            if (!B) return;
            if (!B.contains(Q)) return;
            B.remove(Q), this.sessionCache.set(A, B)
        }
        release(A, Q) {
            let B = this.getUrlString(A);
            this.sessionCache.get(B)?.offerLast(Q)
        }
        destroy() {
            for (let [A, Q] of this.sessionCache) {
                for (let B of Q) {
                    if (!B.destroyed) B.destroy();
                    Q.remove(B)
                }
                this.sessionCache.delete(A)
            }
        }
        setMaxConcurrentStreams(A) {
            if (A && A <= 0) throw RangeError("maxConcurrentStreams must be greater than zero.");
            this.config.maxConcurrency = A
        }
        setDisableConcurrentStreams(A) {
            this.config.disableConcurrency = A
        }
        getUrlString(A) {
            return A.destination.toString()
        }
    }
    class PR1 {
        config;
        configProvider;
        metadata = {
            handlerProtocol: "h2"
        };
        connectionManager = new ZDQ({});
        static create(A) {
            if (typeof A?.handle === "function") return A;
            return new PR1(A)
        }
        constructor(A) {
            this.configProvider = new Promise((Q, B) => {
                if (typeof A === "function") A().then((G) => {
                    Q(G || {})
                }).catch(B);
                else Q(A || {})
            })
        }
        destroy() {
            this.connectionManager.destroy()
        }
        async handle(A, {
            abortSignal: Q,
            requestTimeout: B
        } = {}) {
            if (!this.config) {
                if (this.config = await this.configProvider, this.connectionManager.setDisableConcurrentStreams(this.config.disableConcurrentStreams || !1), this.config.maxConcurrentStreams) this.connectionManager.setMaxConcurrentStreams(this.config.maxConcurrentStreams)
            }
            let {
                requestTimeout: G,
                disableConcurrentStreams: Z
            } = this.config, Y = B ?? G;
            return new Promise((J, X) => {
                let I = !1,
                    W = void 0,
                    K = async (S) => {
                        await W, J(S)
                    }, V = async (S) => {
                        await W, X(S)
                    };
                if (Q?.aborted) {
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
                } = A, $ = "";
                if (A.username != null || A.password != null) {
                    let S = A.username ?? "",
                        u = A.password ?? "";
                    $ = `${S}:${u}@`
                }
                let L = `${E}//${$}${H}${F?`:${F}`:""}`,
                    N = {
                        destination: new URL(L)
                    },
                    M = this.connectionManager.lease(N, {
                        requestTimeout: this.config?.sessionTimeout,
                        disableConcurrentStreams: Z || !1
                    }),
                    R = (S) => {
                        if (Z) this.destroySession(M);
                        I = !0, V(S)
                    },
                    j = eHQ.buildQueryString(z || {}),
                    P = A.path;
                if (j) P += `?${j}`;
                if (A.fragment) P += `#${A.fragment}`;
                let b = M.request({
                    ...A.headers,
                    [TR1.constants.HTTP2_HEADER_PATH]: P,
                    [TR1.constants.HTTP2_HEADER_METHOD]: D
                });
                if (M.ref(), b.on("response", (S) => {
                        let u = new tHQ.HttpResponse({
                            statusCode: S[":status"] || -1,
                            headers: QDQ(S),
                            body: b
                        });
                        if (I = !0, K({
                                response: u
                            }), Z) M.close(), this.connectionManager.deleteSession(L, M)
                    }), Y) b.setTimeout(Y, () => {
                    b.close();
                    let S = Error(`Stream timed out because of no activity for ${Y} ms`);
                    S.name = "TimeoutError", R(S)
                });
                if (Q) {
                    let S = () => {
                        b.close();
                        let u = Error("Request aborted");
                        u.name = "AbortError", R(u)
                    };
                    if (typeof Q.addEventListener === "function") {
                        let u = Q;
                        u.addEventListener("abort", S, {
                            once: !0
                        }), b.once("close", () => u.removeEventListener("abort", S))
                    } else Q.onabort = S
                }
                b.on("frameError", (S, u, g) => {
                    R(Error(`Frame type id ${S} in stream id ${g} has failed with code ${u}.`))
                }), b.on("error", R), b.on("aborted", () => {
                    R(Error(`HTTP/2 stream is abnormally aborted in mid-communication with result code ${b.rstCode}.`))
                }), b.on("close", () => {
                    if (M.unref(), Z) M.destroy();
                    if (!I) R(Error("Unexpected error: http2 request did not get a response"))
                }), W = BDQ(b, A, Y)
            })
        }
        updateHttpClientConfig(A, Q) {
            this.config = void 0, this.configProvider = this.configProvider.then((B) => {
                return {
                    ...B,
                    [A]: Q
                }
            })
        }
        httpHandlerConfigs() {
            return this.config ?? {}
        }
        destroySession(A) {
            if (!A.destroyed) A.destroy()
        }
    }
    class YDQ extends ADQ.Writable {
        bufferedBytes = [];
        _write(A, Q, B) {
            this.bufferedBytes.push(A), B()
        }
    }
    var Mu4 = (A) => {
            if (Ru4(A)) return _u4(A);
            return new Promise((Q, B) => {
                let G = new YDQ;
                A.pipe(G), A.on("error", (Z) => {
                    G.end(), B(Z)
                }), G.on("error", B), G.on("finish", function() {
                    let Z = new Uint8Array(Buffer.concat(this.bufferedBytes));
                    Q(Z)
                })
            })
        },
        Ru4 = (A) => typeof ReadableStream === "function" && A instanceof ReadableStream;
    async function _u4(A) {
        let Q = [],
            B = A.getReader(),
            G = !1,
            Z = 0;
        while (!G) {
            let {
                done: X,
                value: I
            } = await B.read();
            if (I) Q.push(I), Z += I.length;
            G = X
        }
        let Y = new Uint8Array(Z),
            J = 0;
        for (let X of Q) Y.set(X, J), J += X.length;
        return Y
    }
    ju4.DEFAULT_REQUEST_TIMEOUT = Ou4;
    ju4.NodeHttp2Handler = PR1;
    ju4.NodeHttpHandler = BlA;
    ju4.streamCollector = Mu4
});
