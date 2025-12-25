var ZIB = U((CZG, GIB) => {
    var Ns8 = LA("events"),
        ytA = LA("http"),
        {
            Duplex: zZG
        } = LA("stream"),
        {
            createHash: Ls8
        } = LA("crypto"),
        AIB = uc1(),
        o1A = jNA(),
        Os8 = eXB(),
        Ms8 = xtA(),
        {
            GUID: Rs8,
            kWebSocket: _s8
        } = Og(),
        js8 = /^[+/0-9A-Za-z]{22}==$/;
    class BIB extends Ns8 {
        constructor(A, Q) {
            super();
            if (A = {
                    allowSynchronousEvents: !0,
                    autoPong: !0,
                    maxPayload: 104857600,
                    skipUTF8Validation: !1,
                    perMessageDeflate: !1,
                    handleProtocols: null,
                    clientTracking: !0,
                    verifyClient: null,
                    noServer: !1,
                    backlog: null,
                    server: null,
                    host: null,
                    path: null,
                    port: null,
                    WebSocket: Ms8,
                    ...A
                }, A.port == null && !A.server && !A.noServer || A.port != null && (A.server || A.noServer) || A.server && A.noServer) throw TypeError('One and only one of the "port", "server", or "noServer" options must be specified');
            if (A.port != null) this._server = ytA.createServer((B, G) => {
                let Z = ytA.STATUS_CODES[426];
                G.writeHead(426, {
                    "Content-Length": Z.length,
                    "Content-Type": "text/plain"
                }), G.end(Z)
            }), this._server.listen(A.port, A.host, A.backlog, Q);
            else if (A.server) this._server = A.server;
            if (this._server) {
                let B = this.emit.bind(this, "connection");
                this._removeListeners = Ts8(this._server, {
                    listening: this.emit.bind(this, "listening"),
                    error: this.emit.bind(this, "error"),
                    upgrade: (G, Z, Y) => {
                        this.handleUpgrade(G, Z, Y, B)
                    }
                })
            }
            if (A.perMessageDeflate === !0) A.perMessageDeflate = {};
            if (A.clientTracking) this.clients = new Set, this._shouldEmitClose = !1;
            this.options = A, this._state = 0
        }
        address() {
            if (this.options.noServer) throw Error('The server is operating in "noServer" mode');
            if (!this._server) return null;
            return this._server.address()
        }
        close(A) {
            if (this._state === 2) {
                if (A) this.once("close", () => {
                    A(Error("The server is not running"))
                });
                process.nextTick(xNA, this);
                return
            }
            if (A) this.once("close", A);
            if (this._state === 1) return;
            if (this._state = 1, this.options.noServer || this.options.server) {
                if (this._server) this._removeListeners(), this._removeListeners = this._server = null;
                if (this.clients)
                    if (!this.clients.size) process.nextTick(xNA, this);
                    else this._shouldEmitClose = !0;
                else process.nextTick(xNA, this)
            } else {
                let Q = this._server;
                this._removeListeners(), this._removeListeners = this._server = null, Q.close(() => {
                    xNA(this)
                })
            }
        }
        shouldHandle(A) {
            if (this.options.path) {
                let Q = A.url.indexOf("?");
                if ((Q !== -1 ? A.url.slice(0, Q) : A.url) !== this.options.path) return !1
            }
            return !0
        }
        handleUpgrade(A, Q, B, G) {
            Q.on("error", QIB);
            let Z = A.headers["sec-websocket-key"],
                Y = A.headers.upgrade,
                J = +A.headers["sec-websocket-version"];
            if (A.method !== "GET") {
                r1A(this, A, Q, 405, "Invalid HTTP method");
                return
            }
            if (Y === void 0 || Y.toLowerCase() !== "websocket") {
                r1A(this, A, Q, 400, "Invalid Upgrade header");
                return
            }
            if (Z === void 0 || !js8.test(Z)) {
                r1A(this, A, Q, 400, "Missing or invalid Sec-WebSocket-Key header");
                return
            }
            if (J !== 13 && J !== 8) {
                r1A(this, A, Q, 400, "Missing or invalid Sec-WebSocket-Version header", {
                    "Sec-WebSocket-Version": "13, 8"
                });
                return
            }
            if (!this.shouldHandle(A)) {
                yNA(Q, 400);
                return
            }
            let X = A.headers["sec-websocket-protocol"],
                I = new Set;
            if (X !== void 0) try {
                I = Os8.parse(X)
            } catch (V) {
                r1A(this, A, Q, 400, "Invalid Sec-WebSocket-Protocol header");
                return
            }
            let W = A.headers["sec-websocket-extensions"],
                K = {};
            if (this.options.perMessageDeflate && W !== void 0) {
                let V = new o1A(this.options.perMessageDeflate, !0, this.options.maxPayload);
                try {
                    let H = AIB.parse(W);
                    if (H[o1A.extensionName]) V.accept(H[o1A.extensionName]), K[o1A.extensionName] = V
                } catch (H) {
                    r1A(this, A, Q, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
                    return
                }
            }
            if (this.options.verifyClient) {
                let V = {
                    origin: A.headers[`${J===8?"sec-websocket-origin":"origin"}`],
                    secure: !!(A.socket.authorized || A.socket.encrypted),
                    req: A
                };
                if (this.options.verifyClient.length === 2) {
                    this.options.verifyClient(V, (H, D, F, E) => {
                        if (!H) return yNA(Q, D || 401, F, E);
                        this.completeUpgrade(K, Z, I, A, Q, B, G)
                    });
                    return
                }
                if (!this.options.verifyClient(V)) return yNA(Q, 401)
            }
            this.completeUpgrade(K, Z, I, A, Q, B, G)
        }
        completeUpgrade(A, Q, B, G, Z, Y, J) {
            if (!Z.readable || !Z.writable) return Z.destroy();
            if (Z[_s8]) throw Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
            if (this._state > 0) return yNA(Z, 503);
            let I = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${Ls8("sha1").update(Q+Rs8).digest("base64")}`],
                W = new this.options.WebSocket(null, void 0, this.options);
            if (B.size) {
                let K = this.options.handleProtocols ? this.options.handleProtocols(B, G) : B.values().next().value;
                if (K) I.push(`Sec-WebSocket-Protocol: ${K}`), W._protocol = K
            }
            if (A[o1A.extensionName]) {
                let K = A[o1A.extensionName].params,
                    V = AIB.format({
                        [o1A.extensionName]: [K]
                    });
                I.push(`Sec-WebSocket-Extensions: ${V}`), W._extensions = A
            }
            if (this.emit("headers", I, G), Z.write(I.concat(`\r
`).join(`\r
`)), Z.removeListener("error", QIB), W.setSocket(Z, Y, {
                    allowSynchronousEvents: this.options.allowSynchronousEvents,
                    maxPayload: this.options.maxPayload,
                    skipUTF8Validation: this.options.skipUTF8Validation
                }), this.clients) this.clients.add(W), W.on("close", () => {
                if (this.clients.delete(W), this._shouldEmitClose && !this.clients.size) process.nextTick(xNA, this)
            });
            J(W, G)
        }
    }
    GIB.exports = BIB;

    function Ts8(A, Q) {
        for (let B of Object.keys(Q)) A.on(B, Q[B]);
        return function() {
            for (let G of Object.keys(Q)) A.removeListener(G, Q[G])
        }
    }

    function xNA(A) {
        A._state = 2, A.emit("close")
    }

    function QIB() {
        this.destroy()
    }

    function yNA(A, Q, B, G) {
        B = B || ytA.STATUS_CODES[Q], G = {
            Connection: "close",
            "Content-Type": "text/html",
            "Content-Length": Buffer.byteLength(B),
            ...G
        }, A.once("finish", A.destroy), A.end(`HTTP/1.1 ${Q} ${ytA.STATUS_CODES[Q]}\r
` + Object.keys(G).map((Z) => `${Z}: ${G[Z]}`).join(`\r
`) + `\r
\r
` + B)
    }

    function r1A(A, Q, B, G, Z, Y) {
        if (A.listenerCount("wsClientError")) {
            let J = Error(Z);
            Error.captureStackTrace(J, r1A), A.emit("wsClientError", J, B, Q)
        } else yNA(B, G, Z, Y)
    }
});
