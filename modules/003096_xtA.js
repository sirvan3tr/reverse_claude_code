var xtA = U((HZG, nXB) => {
    var cr8 = LA("events"),
        lr8 = LA("https"),
        ir8 = LA("http"),
        hXB = LA("net"),
        nr8 = LA("tls"),
        {
            randomBytes: ar8,
            createHash: or8
        } = LA("crypto"),
        {
            Duplex: KZG,
            Readable: VZG
        } = LA("stream"),
        {
            URL: mc1
        } = LA("url"),
        Oi = jNA(),
        rr8 = bc1(),
        sr8 = hc1(),
        {
            isBlob: tr8
        } = VYA(),
        {
            BINARY_TYPES: bXB,
            EMPTY_BUFFER: TtA,
            GUID: er8,
            kForOnEventAttribute: dc1,
            kListener: As8,
            kStatusCode: Qs8,
            kWebSocket: kH,
            NOOP: gXB
        } = Og(),
        {
            EventTarget: {
                addEventListener: Bs8,
                removeEventListener: Gs8
            }
        } = vXB(),
        {
            format: Zs8,
            parse: Ys8
        } = uc1(),
        {
            toBuffer: Js8
        } = RNA(),
        uXB = Symbol("kAborted"),
        pc1 = [8, 13],
        Rg = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"],
        Xs8 = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    class p6 extends cr8 {
        constructor(A, Q, B) {
            super();
            if (this._binaryType = bXB[0], this._closeCode = 1006, this._closeFrameReceived = !1, this._closeFrameSent = !1, this._closeMessage = TtA, this._closeTimer = null, this._errorEmitted = !1, this._extensions = {}, this._paused = !1, this._protocol = "", this._readyState = p6.CONNECTING, this._receiver = null, this._sender = null, this._socket = null, A !== null) {
                if (this._bufferedAmount = 0, this._isServer = !1, this._redirects = 0, Q === void 0) Q = [];
                else if (!Array.isArray(Q))
                    if (typeof Q === "object" && Q !== null) B = Q, Q = [];
                    else Q = [Q];
                mXB(this, A, Q, B)
            } else this._autoPong = B.autoPong, this._isServer = !0
        }
        get binaryType() {
            return this._binaryType
        }
        set binaryType(A) {
            if (!bXB.includes(A)) return;
            if (this._binaryType = A, this._receiver) this._receiver._binaryType = A
        }
        get bufferedAmount() {
            if (!this._socket) return this._bufferedAmount;
            return this._socket._writableState.length + this._sender._bufferedBytes
        }
        get extensions() {
            return Object.keys(this._extensions).join()
        }
        get isPaused() {
            return this._paused
        }
        get onclose() {
            return null
        }
        get onerror() {
            return null
        }
        get onopen() {
            return null
        }
        get onmessage() {
            return null
        }
        get protocol() {
            return this._protocol
        }
        get readyState() {
            return this._readyState
        }
        get url() {
            return this._url
        }
        setSocket(A, Q, B) {
            let G = new rr8({
                    allowSynchronousEvents: B.allowSynchronousEvents,
                    binaryType: this.binaryType,
                    extensions: this._extensions,
                    isServer: this._isServer,
                    maxPayload: B.maxPayload,
                    skipUTF8Validation: B.skipUTF8Validation
                }),
                Z = new sr8(A, this._extensions, B.generateMask);
            if (this._receiver = G, this._sender = Z, this._socket = A, G[kH] = this, Z[kH] = this, A[kH] = this, G.on("conclude", Ks8), G.on("drain", Vs8), G.on("error", Hs8), G.on("message", Ds8), G.on("ping", Fs8), G.on("pong", Es8), Z.onerror = zs8, A.setTimeout) A.setTimeout(0);
            if (A.setNoDelay) A.setNoDelay();
            if (Q.length > 0) A.unshift(Q);
            A.on("close", cXB), A.on("data", StA), A.on("end", lXB), A.on("error", iXB), this._readyState = p6.OPEN, this.emit("open")
        }
        emitClose() {
            if (!this._socket) {
                this._readyState = p6.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
                return
            }
            if (this._extensions[Oi.extensionName]) this._extensions[Oi.extensionName].cleanup();
            this._receiver.removeAllListeners(), this._readyState = p6.CLOSED, this.emit("close", this._closeCode, this._closeMessage)
        }
        close(A, Q) {
            if (this.readyState === p6.CLOSED) return;
            if (this.readyState === p6.CONNECTING) {
                MN(this, this._req, "WebSocket was closed before the connection was established");
                return
            }
            if (this.readyState === p6.CLOSING) {
                if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) this._socket.end();
                return
            }
            this._readyState = p6.CLOSING, this._sender.close(A, Q, !this._isServer, (B) => {
                if (B) return;
                if (this._closeFrameSent = !0, this._closeFrameReceived || this._receiver._writableState.errorEmitted) this._socket.end()
            }), pXB(this)
        }
        pause() {
            if (this.readyState === p6.CONNECTING || this.readyState === p6.CLOSED) return;
            this._paused = !0, this._socket.pause()
        }
        ping(A, Q, B) {
            if (this.readyState === p6.CONNECTING) throw Error("WebSocket is not open: readyState 0 (CONNECTING)");
            if (typeof A === "function") B = A, A = Q = void 0;
            else if (typeof Q === "function") B = Q, Q = void 0;
            if (typeof A === "number") A = A.toString();
            if (this.readyState !== p6.OPEN) {
                cc1(this, A, B);
                return
            }
            if (Q === void 0) Q = !this._isServer;
            this._sender.ping(A || TtA, Q, B)
        }
        pong(A, Q, B) {
            if (this.readyState === p6.CONNECTING) throw Error("WebSocket is not open: readyState 0 (CONNECTING)");
            if (typeof A === "function") B = A, A = Q = void 0;
            else if (typeof Q === "function") B = Q, Q = void 0;
            if (typeof A === "number") A = A.toString();
            if (this.readyState !== p6.OPEN) {
                cc1(this, A, B);
                return
            }
            if (Q === void 0) Q = !this._isServer;
            this._sender.pong(A || TtA, Q, B)
        }
        resume() {
            if (this.readyState === p6.CONNECTING || this.readyState === p6.CLOSED) return;
            if (this._paused = !1, !this._receiver._writableState.needDrain) this._socket.resume()
        }
        send(A, Q, B) {
            if (this.readyState === p6.CONNECTING) throw Error("WebSocket is not open: readyState 0 (CONNECTING)");
            if (typeof Q === "function") B = Q, Q = {};
            if (typeof A === "number") A = A.toString();
            if (this.readyState !== p6.OPEN) {
                cc1(this, A, B);
                return
            }
            let G = {
                binary: typeof A !== "string",
                mask: !this._isServer,
                compress: !0,
                fin: !0,
                ...Q
            };
            if (!this._extensions[Oi.extensionName]) G.compress = !1;
            this._sender.send(A || TtA, G, B)
        }
        terminate() {
            if (this.readyState === p6.CLOSED) return;
            if (this.readyState === p6.CONNECTING) {
                MN(this, this._req, "WebSocket was closed before the connection was established");
                return
            }
            if (this._socket) this._readyState = p6.CLOSING, this._socket.destroy()
        }
    }
    Object.defineProperty(p6, "CONNECTING", {
        enumerable: !0,
        value: Rg.indexOf("CONNECTING")
    });
    Object.defineProperty(p6.prototype, "CONNECTING", {
        enumerable: !0,
        value: Rg.indexOf("CONNECTING")
    });
    Object.defineProperty(p6, "OPEN", {
        enumerable: !0,
        value: Rg.indexOf("OPEN")
    });
    Object.defineProperty(p6.prototype, "OPEN", {
        enumerable: !0,
        value: Rg.indexOf("OPEN")
    });
    Object.defineProperty(p6, "CLOSING", {
        enumerable: !0,
        value: Rg.indexOf("CLOSING")
    });
    Object.defineProperty(p6.prototype, "CLOSING", {
        enumerable: !0,
        value: Rg.indexOf("CLOSING")
    });
    Object.defineProperty(p6, "CLOSED", {
        enumerable: !0,
        value: Rg.indexOf("CLOSED")
    });
    Object.defineProperty(p6.prototype, "CLOSED", {
        enumerable: !0,
        value: Rg.indexOf("CLOSED")
    });
    ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach((A) => {
        Object.defineProperty(p6.prototype, A, {
            enumerable: !0
        })
    });
    ["open", "error", "close", "message"].forEach((A) => {
        Object.defineProperty(p6.prototype, `on${A}`, {
            enumerable: !0,
            get() {
                for (let Q of this.listeners(A))
                    if (Q[dc1]) return Q[As8];
                return null
            },
            set(Q) {
                for (let B of this.listeners(A))
                    if (B[dc1]) {
                        this.removeListener(A, B);
                        break
                    } if (typeof Q !== "function") return;
                this.addEventListener(A, Q, {
                    [dc1]: !0
                })
            }
        })
    });
    p6.prototype.addEventListener = Bs8;
    p6.prototype.removeEventListener = Gs8;
    nXB.exports = p6;

    function mXB(A, Q, B, G) {
        let Z = {
            allowSynchronousEvents: !0,
            autoPong: !0,
            protocolVersion: pc1[1],
            maxPayload: 104857600,
            skipUTF8Validation: !1,
            perMessageDeflate: !0,
            followRedirects: !1,
            maxRedirects: 10,
            ...G,
            socketPath: void 0,
            hostname: void 0,
            protocol: void 0,
            timeout: void 0,
            method: "GET",
            host: void 0,
            path: void 0,
            port: void 0
        };
        if (A._autoPong = Z.autoPong, !pc1.includes(Z.protocolVersion)) throw RangeError(`Unsupported protocol version: ${Z.protocolVersion} (supported versions: ${pc1.join(", ")})`);
        let Y;
        if (Q instanceof mc1) Y = Q;
        else try {
            Y = new mc1(Q)
        } catch (E) {
            throw SyntaxError(`Invalid URL: ${Q}`)
        }
        if (Y.protocol === "http:") Y.protocol = "ws:";
        else if (Y.protocol === "https:") Y.protocol = "wss:";
        A._url = Y.href;
        let J = Y.protocol === "wss:",
            X = Y.protocol === "ws+unix:",
            I;
        if (Y.protocol !== "ws:" && !J && !X) I = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
        else if (X && !Y.pathname) I = "The URL's pathname is empty";
        else if (Y.hash) I = "The URL contains a fragment identifier";
        if (I) {
            let E = SyntaxError(I);
            if (A._redirects === 0) throw E;
            else {
                PtA(A, E);
                return
            }
        }
        let W = J ? 443 : 80,
            K = ar8(16).toString("base64"),
            V = J ? lr8.request : ir8.request,
            H = new Set,
            D;
        if (Z.createConnection = Z.createConnection || (J ? Ws8 : Is8), Z.defaultPort = Z.defaultPort || W, Z.port = Y.port || W, Z.host = Y.hostname.startsWith("[") ? Y.hostname.slice(1, -1) : Y.hostname, Z.headers = {
                ...Z.headers,
                "Sec-WebSocket-Version": Z.protocolVersion,
                "Sec-WebSocket-Key": K,
                Connection: "Upgrade",
                Upgrade: "websocket"
            }, Z.path = Y.pathname + Y.search, Z.timeout = Z.handshakeTimeout, Z.perMessageDeflate) D = new Oi(Z.perMessageDeflate !== !0 ? Z.perMessageDeflate : {}, !1, Z.maxPayload), Z.headers["Sec-WebSocket-Extensions"] = Zs8({
            [Oi.extensionName]: D.offer()
        });
        if (B.length) {
            for (let E of B) {
                if (typeof E !== "string" || !Xs8.test(E) || H.has(E)) throw SyntaxError("An invalid or duplicated subprotocol was specified");
                H.add(E)
            }
            Z.headers["Sec-WebSocket-Protocol"] = B.join(",")
        }
        if (Z.origin)
            if (Z.protocolVersion < 13) Z.headers["Sec-WebSocket-Origin"] = Z.origin;
            else Z.headers.Origin = Z.origin;
        if (Y.username || Y.password) Z.auth = `${Y.username}:${Y.password}`;
        if (X) {
            let E = Z.path.split(":");
            Z.socketPath = E[0], Z.path = E[1]
        }
        let F;
        if (Z.followRedirects) {
            if (A._redirects === 0) {
                A._originalIpc = X, A._originalSecure = J, A._originalHostOrSocketPath = X ? Z.socketPath : Y.host;
                let E = G && G.headers;
                if (G = {
                        ...G,
                        headers: {}
                    }, E)
                    for (let [z, $] of Object.entries(E)) G.headers[z.toLowerCase()] = $
            } else if (A.listenerCount("redirect") === 0) {
                let E = X ? A._originalIpc ? Z.socketPath === A._originalHostOrSocketPath : !1 : A._originalIpc ? !1 : Y.host === A._originalHostOrSocketPath;
                if (!E || A._originalSecure && !J) {
                    if (delete Z.headers.authorization, delete Z.headers.cookie, !E) delete Z.headers.host;
                    Z.auth = void 0
                }
            }
            if (Z.auth && !G.headers.authorization) G.headers.authorization = "Basic " + Buffer.from(Z.auth).toString("base64");
            if (F = A._req = V(Z), A._redirects) A.emit("redirect", A.url, F)
        } else F = A._req = V(Z);
        if (Z.timeout) F.on("timeout", () => {
            MN(A, F, "Opening handshake has timed out")
        });
        if (F.on("error", (E) => {
                if (F === null || F[uXB]) return;
                F = A._req = null, PtA(A, E)
            }), F.on("response", (E) => {
                let z = E.headers.location,
                    $ = E.statusCode;
                if (z && Z.followRedirects && $ >= 300 && $ < 400) {
                    if (++A._redirects > Z.maxRedirects) {
                        MN(A, F, "Maximum redirects exceeded");
                        return
                    }
                    F.abort();
                    let L;
                    try {
                        L = new mc1(z, Q)
                    } catch (N) {
                        let M = SyntaxError(`Invalid URL: ${z}`);
                        PtA(A, M);
                        return
                    }
                    mXB(A, L, B, G)
                } else if (!A.emit("unexpected-response", F, E)) MN(A, F, `Unexpected server response: ${E.statusCode}`)
            }), F.on("upgrade", (E, z, $) => {
                if (A.emit("upgrade", E), A.readyState !== p6.CONNECTING) return;
                F = A._req = null;
                let L = E.headers.upgrade;
                if (L === void 0 || L.toLowerCase() !== "websocket") {
                    MN(A, z, "Invalid Upgrade header");
                    return
                }
                let N = or8("sha1").update(K + er8).digest("base64");
                if (E.headers["sec-websocket-accept"] !== N) {
                    MN(A, z, "Invalid Sec-WebSocket-Accept header");
                    return
                }
                let M = E.headers["sec-websocket-protocol"],
                    R;
                if (M !== void 0) {
                    if (!H.size) R = "Server sent a subprotocol but none was requested";
                    else if (!H.has(M)) R = "Server sent an invalid subprotocol"
                } else if (H.size) R = "Server sent no subprotocol";
                if (R) {
                    MN(A, z, R);
                    return
                }
                if (M) A._protocol = M;
                let j = E.headers["sec-websocket-extensions"];
                if (j !== void 0) {
                    if (!D) {
                        MN(A, z, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
                        return
                    }
                    let P;
                    try {
                        P = Ys8(j)
                    } catch (S) {
                        MN(A, z, "Invalid Sec-WebSocket-Extensions header");
                        return
                    }
                    let b = Object.keys(P);
                    if (b.length !== 1 || b[0] !== Oi.extensionName) {
                        MN(A, z, "Server indicated an extension that was not requested");
                        return
                    }
                    try {
                        D.accept(P[Oi.extensionName])
                    } catch (S) {
                        MN(A, z, "Invalid Sec-WebSocket-Extensions header");
                        return
                    }
                    A._extensions[Oi.extensionName] = D
                }
                A.setSocket(z, $, {
                    allowSynchronousEvents: Z.allowSynchronousEvents,
                    generateMask: Z.generateMask,
                    maxPayload: Z.maxPayload,
                    skipUTF8Validation: Z.skipUTF8Validation
                })
            }), Z.finishRequest) Z.finishRequest(F, A);
        else F.end()
    }

    function PtA(A, Q) {
        A._readyState = p6.CLOSING, A._errorEmitted = !0, A.emit("error", Q), A.emitClose()
    }

    function Is8(A) {
        return A.path = A.socketPath, hXB.connect(A)
    }

    function Ws8(A) {
        if (A.path = void 0, !A.servername && A.servername !== "") A.servername = hXB.isIP(A.host) ? "" : A.host;
        return nr8.connect(A)
    }

    function MN(A, Q, B) {
        A._readyState = p6.CLOSING;
        let G = Error(B);
        if (Error.captureStackTrace(G, MN), Q.setHeader) {
            if (Q[uXB] = !0, Q.abort(), Q.socket && !Q.socket.destroyed) Q.socket.destroy();
            process.nextTick(PtA, A, G)
        } else Q.destroy(G), Q.once("error", A.emit.bind(A, "error")), Q.once("close", A.emitClose.bind(A))
    }

    function cc1(A, Q, B) {
        if (Q) {
            let G = tr8(Q) ? Q.size : Js8(Q).length;
            if (A._socket) A._sender._bufferedBytes += G;
            else A._bufferedAmount += G
        }
        if (B) {
            let G = Error(`WebSocket is not open: readyState ${A.readyState} (${Rg[A.readyState]})`);
            process.nextTick(B, G)
        }
    }

    function Ks8(A, Q) {
        let B = this[kH];
        if (B._closeFrameReceived = !0, B._closeMessage = Q, B._closeCode = A, B._socket[kH] === void 0) return;
        if (B._socket.removeListener("data", StA), process.nextTick(dXB, B._socket), A === 1005) B.close();
        else B.close(A, Q)
    }

    function Vs8() {
        let A = this[kH];
        if (!A.isPaused) A._socket.resume()
    }

    function Hs8(A) {
        let Q = this[kH];
        if (Q._socket[kH] !== void 0) Q._socket.removeListener("data", StA), process.nextTick(dXB, Q._socket), Q.close(A[Qs8]);
        if (!Q._errorEmitted) Q._errorEmitted = !0, Q.emit("error", A)
    }

    function fXB() {
        this[kH].emitClose()
    }

    function Ds8(A, Q) {
        this[kH].emit("message", A, Q)
    }

    function Fs8(A) {
        let Q = this[kH];
        if (Q._autoPong) Q.pong(A, !this._isServer, gXB);
        Q.emit("ping", A)
    }

    function Es8(A) {
        this[kH].emit("pong", A)
    }

    function dXB(A) {
        A.resume()
    }

    function zs8(A) {
        let Q = this[kH];
        if (Q.readyState === p6.CLOSED) return;
        if (Q.readyState === p6.OPEN) Q._readyState = p6.CLOSING, pXB(Q);
        if (this._socket.end(), !Q._errorEmitted) Q._errorEmitted = !0, Q.emit("error", A)
    }

    function pXB(A) {
        A._closeTimer = setTimeout(A._socket.destroy.bind(A._socket), 30000)
    }

    function cXB() {
        let A = this[kH];
        this.removeListener("close", cXB), this.removeListener("data", StA), this.removeListener("end", lXB), A._readyState = p6.CLOSING;
        let Q;
        if (!this._readableState.endEmitted && !A._closeFrameReceived && !A._receiver._writableState.errorEmitted && (Q = A._socket.read()) !== null) A._receiver.write(Q);
        if (A._receiver.end(), this[kH] = void 0, clearTimeout(A._closeTimer), A._receiver._writableState.finished || A._receiver._writableState.errorEmitted) A.emitClose();
        else A._receiver.on("error", fXB), A._receiver.on("finish", fXB)
    }

    function StA(A) {
        if (!this[kH]._receiver.write(A)) this.pause()
    }

    function lXB() {
        let A = this[kH];
        A._readyState = p6.CLOSING, A._receiver.end(), this.end()
    }

    function iXB() {
        let A = this[kH];
        if (this.removeListener("error", iXB), this.on("error", gXB), A) A._readyState = p6.CLOSING, this.destroy()
    }
});
