var XyQ = U((lo6) => {
    var To6 = iUA(),
        Po6 = _xQ(),
        Tk1 = qk1(),
        So6 = kxQ(),
        GyQ = gxQ(),
        ByQ = QyQ(),
        xo6 = (A, Q, B, G) => {
            let Z = A,
                Y = {
                    start() {},
                    async transform(J, X) {
                        try {
                            let I = new Date(Date.now() + await G()),
                                W = {
                                    ":date": {
                                        type: "timestamp",
                                        value: I
                                    }
                                },
                                K = await Q.sign({
                                    message: {
                                        body: J,
                                        headers: W
                                    },
                                    priorSignature: Z
                                }, {
                                    signingDate: I
                                });
                            Z = K.signature;
                            let V = B.encode({
                                headers: {
                                    ...W,
                                    ":chunk-signature": {
                                        type: "binary",
                                        value: Po6.fromHex(K.signature)
                                    }
                                },
                                body: J
                            });
                            X.enqueue(V)
                        } catch (I) {
                            X.error(I)
                        }
                    }
                };
            return new TransformStream({
                ...Y
            })
        };
    class ZyQ {
        messageSigner;
        eventStreamCodec;
        systemClockOffsetProvider;
        constructor(A) {
            this.messageSigner = A.messageSigner, this.eventStreamCodec = new To6.EventStreamCodec(A.utf8Encoder, A.utf8Decoder), this.systemClockOffsetProvider = async () => A.systemClockOffset ?? 0
        }
        async handle(A, Q, B = {}) {
            let G = Q.request,
                {
                    body: Z,
                    headers: Y,
                    query: J
                } = G;
            if (!(Z instanceof ReadableStream)) throw Error("Eventstream payload must be a ReadableStream.");
            let X = new TransformStream;
            G.body = X.readable;
            let I;
            try {
                I = await A(Q)
            } catch (D) {
                throw G.body.cancel(), D
            }
            let K = ((Y.authorization || "").match(/Signature=([\w]+)$/) || [])[1] || J && J["X-Amz-Signature"] || "",
                V = xo6(K, await this.messageSigner(), this.eventStreamCodec, this.systemClockOffsetProvider);
            return Z.pipeThrough(V).pipeThrough(X), I
        }
    }
    var yo6 = (A) => new ZyQ(A),
        vo6 = () => (A) => async (Q) => {
            let B = {
                    ...Q.input
                },
                G = await A(Q),
                Z = G.output;
            if (B.SessionId && Z.SessionId == null) Z.SessionId = B.SessionId;
            return G
        }, ko6 = {
            step: "initialize",
            name: "injectSessionIdMiddleware",
            tags: ["WEBSOCKET", "EVENT_STREAM"],
            override: !0
        }, bo6 = (A, Q) => (B) => (G) => {
            let {
                request: Z
            } = G;
            if (Tk1.HttpRequest.isInstance(Z) && A.requestHandler.metadata?.handlerProtocol?.toLowerCase().includes("websocket")) {
                Z.protocol = "wss:", Z.method = "GET", Z.path = `${Z.path}-websocket`;
                let {
                    headers: Y
                } = Z;
                delete Y["content-type"], delete Y["x-amz-content-sha256"];
                for (let J of Object.keys(Y))
                    if (J.indexOf(Q.headerPrefix) === 0) {
                        let X = J.replace(Q.headerPrefix, "");
                        Z.query[X] = Y[J]
                    } if (Y["x-amz-user-agent"]) Z.query["user-agent"] = Y["x-amz-user-agent"];
                Z.headers = {
                    host: Y.host ?? Z.hostname
                }
            }
            return B(G)
        }, fo6 = {
            name: "websocketEndpointMiddleware",
            tags: ["WEBSOCKET", "EVENT_STREAM"],
            relation: "after",
            toMiddleware: "eventStreamHeaderMiddleware",
            override: !0
        }, ho6 = (A, Q) => ({
            applyToStack: (B) => {
                B.addRelativeTo(bo6(A, Q), fo6), B.add(vo6(), ko6)
            }
        }), YyQ = (A) => A.protocol === "ws:" || A.protocol === "wss:";
    class JyQ {
        signer;
        constructor(A) {
            this.signer = A.signer
        }
        presign(A, Q = {}) {
            return this.signer.presign(A, Q)
        }
        async sign(A, Q) {
            if (Tk1.HttpRequest.isInstance(A) && YyQ(A)) return {
                ...await this.signer.presign({
                    ...A,
                    body: ""
                }, {
                    ...Q,
                    expiresIn: 60,
                    unsignableHeaders: new Set(Object.keys(A.headers).filter((G) => G !== "host"))
                }),
                body: A.body
            };
            else return this.signer.sign(A, Q)
        }
    }
    var go6 = (A) => {
            let {
                signer: Q
            } = A;
            return Object.assign(A, {
                signer: async (B) => {
                    let G = await Q(B);
                    if (uo6(G)) return new JyQ({
                        signer: G
                    });
                    throw Error("Expected WebsocketSignatureV4 signer, please check the client constructor.")
                }
            })
        },
        uo6 = (A) => !!A,
        mo6 = 2000;
    class Pk1 {
        metadata = {
            handlerProtocol: "websocket/h1.1"
        };
        config;
        configPromise;
        httpHandler;
        sockets = {};
        static create(A, Q = new ByQ.FetchHttpHandler) {
            if (typeof A?.handle === "function") return A;
            return new Pk1(A, Q)
        }
        constructor(A, Q = new ByQ.FetchHttpHandler) {
            if (this.httpHandler = Q, typeof A === "function") this.config = {}, this.configPromise = A().then((B) => this.config = B ?? {});
            else this.config = A ?? {}, this.configPromise = Promise.resolve(this.config)
        }
        destroy() {
            for (let [A, Q] of Object.entries(this.sockets)) {
                for (let B of Q) B.close(1000, "Socket closed through destroy() call");
                delete this.sockets[A]
            }
        }
        async handle(A) {
            if (!YyQ(A)) return this.httpHandler.handle(A);
            let Q = So6.formatUrl(A),
                B = new WebSocket(Q);
            if (!this.sockets[Q]) this.sockets[Q] = [];
            this.sockets[Q].push(B), B.binaryType = "arraybuffer", this.config = await this.configPromise;
            let {
                connectionTimeout: G = mo6
            } = this.config;
            await this.waitForReady(B, G);
            let {
                body: Z
            } = A, Y = do6(Z), J = this.connect(B, Y), X = po6(J);
            return {
                response: new Tk1.HttpResponse({
                    statusCode: 200,
                    body: X
                })
            }
        }
        updateHttpClientConfig(A, Q) {
            this.configPromise = this.configPromise.then((B) => {
                return B[A] = Q, B
            })
        }
        httpHandlerConfigs() {
            return this.config ?? {}
        }
        removeNotUsableSockets(A) {
            this.sockets[A] = (this.sockets[A] ?? []).filter((Q) => ![WebSocket.CLOSING, WebSocket.CLOSED].includes(Q.readyState))
        }
        waitForReady(A, Q) {
            return new Promise((B, G) => {
                let Z = setTimeout(() => {
                    this.removeNotUsableSockets(A.url), G({
                        $metadata: {
                            httpStatusCode: 500
                        }
                    })
                }, Q);
                A.onopen = () => {
                    clearTimeout(Z), B()
                }
            })
        }
        connect(A, Q) {
            let B = void 0,
                G = !1,
                Z = () => {},
                Y = () => {};
            A.onmessage = (I) => {
                Y({
                    done: !1,
                    value: new Uint8Array(I.data)
                })
            }, A.onerror = (I) => {
                G = !0, A.close(), Z(I)
            }, A.onclose = () => {
                if (this.removeNotUsableSockets(A.url), G) return;
                if (B) Z(B);
                else Y({
                    done: !0,
                    value: void 0
                })
            };
            let J = {
                [Symbol.asyncIterator]: () => ({
                    next: () => {
                        return new Promise((I, W) => {
                            Y = I, Z = W
                        })
                    }
                })
            };
            return (async () => {
                try {
                    for await (let I of Q) A.send(I)
                } catch (I) {
                    B = I
                } finally {
                    A.close(1000)
                }
            })(), J
        }
    }
    var do6 = (A) => {
            if (A[Symbol.asyncIterator]) return A;
            if (co6(A)) return GyQ.readableStreamtoIterable(A);
            return {
                [Symbol.asyncIterator]: async function*() {
                    yield A
                }
            }
        },
        po6 = (A) => typeof ReadableStream === "function" ? GyQ.iterableToReadableStream(A) : A,
        co6 = (A) => typeof ReadableStream === "function" && A instanceof ReadableStream;
    lo6.WebSocketFetchHandler = Pk1;
    lo6.eventStreamPayloadHandlerProvider = yo6;
    lo6.getWebSocketPlugin = ho6;
    lo6.resolveWebSocketConfig = go6
});
