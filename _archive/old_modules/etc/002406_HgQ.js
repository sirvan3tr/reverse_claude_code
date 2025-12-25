var HgQ = U((CAG, VgQ) => {
    var y4 = LA("node:assert"),
        L6 = N3(),
        {
            channels: QgQ
        } = NGA(),
        Tf1 = Wf1(),
        {
            RequestContentLengthMismatchError: cAA,
            ResponseContentLengthMismatchError: dG8,
            RequestAbortedError: XgQ,
            HeadersTimeoutError: pG8,
            HeadersOverflowError: cG8,
            SocketError: taA,
            InformationalError: bGA,
            BodyTimeoutError: lG8,
            HTTPParserError: iG8,
            ResponseExceededMaxSizeError: nG8
        } = o7(),
        {
            kUrl: IgQ,
            kReset: kU,
            kClient: yf1,
            kParser: XI,
            kBlocking: LwA,
            kRunning: fE,
            kPending: aG8,
            kSize: BgQ,
            kWriting: gl,
            kQueue: vj,
            kNoRef: qwA,
            kKeepAliveDefaultTimeout: oG8,
            kHostHeader: rG8,
            kPendingIdx: sG8,
            kRunningIdx: WM,
            kError: KM,
            kPipelining: raA,
            kSocket: fGA,
            kKeepAliveTimeoutValue: eaA,
            kMaxHeadersSize: Pf1,
            kKeepAliveMaxTimeout: tG8,
            kKeepAliveTimeoutThreshold: eG8,
            kHeadersTimeout: AZ8,
            kBodyTimeout: QZ8,
            kStrictContentLength: vf1,
            kMaxRequests: GgQ,
            kCounter: BZ8,
            kMaxResponseSize: GZ8,
            kOnError: ZZ8,
            kResume: hl,
            kHTTPContext: WgQ
        } = bJ(),
        ky = rfQ(),
        YZ8 = Buffer.alloc(0),
        naA = Buffer[Symbol.species],
        aaA = L6.addListener,
        JZ8 = L6.removeAllListeners,
        Sf1;
    async function XZ8() {
        let A = process.env.JEST_WORKER_ID ? Ef1() : void 0,
            Q;
        try {
            Q = await WebAssembly.compile(efQ())
        } catch (B) {
            Q = await WebAssembly.compile(A || Ef1())
        }
        return await WebAssembly.instantiate(Q, {
            env: {
                wasm_on_url: (B, G, Z) => {
                    return 0
                },
                wasm_on_status: (B, G, Z) => {
                    y4(zV.ptr === B);
                    let Y = G - fy + by.byteOffset;
                    return zV.onStatus(new naA(by.buffer, Y, Z)) || 0
                },
                wasm_on_message_begin: (B) => {
                    return y4(zV.ptr === B), zV.onMessageBegin() || 0
                },
                wasm_on_header_field: (B, G, Z) => {
                    y4(zV.ptr === B);
                    let Y = G - fy + by.byteOffset;
                    return zV.onHeaderField(new naA(by.buffer, Y, Z)) || 0
                },
                wasm_on_header_value: (B, G, Z) => {
                    y4(zV.ptr === B);
                    let Y = G - fy + by.byteOffset;
                    return zV.onHeaderValue(new naA(by.buffer, Y, Z)) || 0
                },
                wasm_on_headers_complete: (B, G, Z, Y) => {
                    return y4(zV.ptr === B), zV.onHeadersComplete(G, Boolean(Z), Boolean(Y)) || 0
                },
                wasm_on_body: (B, G, Z) => {
                    y4(zV.ptr === B);
                    let Y = G - fy + by.byteOffset;
                    return zV.onBody(new naA(by.buffer, Y, Z)) || 0
                },
                wasm_on_message_complete: (B) => {
                    return y4(zV.ptr === B), zV.onMessageComplete() || 0
                }
            }
        })
    }
    var xf1 = null,
        kf1 = XZ8();
    kf1.catch();
    var zV = null,
        by = null,
        oaA = 0,
        fy = null,
        IZ8 = 0,
        NwA = 1,
        hGA = 2 | NwA,
        saA = 4 | NwA,
        bf1 = 8 | IZ8;
    class KgQ {
        constructor(A, Q, {
            exports: B
        }) {
            y4(Number.isFinite(A[Pf1]) && A[Pf1] > 0), this.llhttp = B, this.ptr = this.llhttp.llhttp_alloc(ky.TYPE.RESPONSE), this.client = A, this.socket = Q, this.timeout = null, this.timeoutValue = null, this.timeoutType = null, this.statusCode = null, this.statusText = "", this.upgrade = !1, this.headers = [], this.headersSize = 0, this.headersMaxSize = A[Pf1], this.shouldKeepAlive = !1, this.paused = !1, this.resume = this.resume.bind(this), this.bytesRead = 0, this.keepAlive = "", this.contentLength = "", this.connection = "", this.maxResponseSize = A[GZ8]
        }
        setTimeout(A, Q) {
            if (A !== this.timeoutValue || Q & NwA ^ this.timeoutType & NwA) {
                if (this.timeout) Tf1.clearTimeout(this.timeout), this.timeout = null;
                if (A)
                    if (Q & NwA) this.timeout = Tf1.setFastTimeout(ZgQ, A, new WeakRef(this));
                    else this.timeout = setTimeout(ZgQ, A, new WeakRef(this)), this.timeout.unref();
                this.timeoutValue = A
            } else if (this.timeout) {
                if (this.timeout.refresh) this.timeout.refresh()
            }
            this.timeoutType = Q
        }
        resume() {
            if (this.socket.destroyed || !this.paused) return;
            if (y4(this.ptr != null), y4(zV == null), this.llhttp.llhttp_resume(this.ptr), y4(this.timeoutType === saA), this.timeout) {
                if (this.timeout.refresh) this.timeout.refresh()
            }
            this.paused = !1, this.execute(this.socket.read() || YZ8), this.readMore()
        }
        readMore() {
            while (!this.paused && this.ptr) {
                let A = this.socket.read();
                if (A === null) break;
                this.execute(A)
            }
        }
        execute(A) {
            y4(this.ptr != null), y4(zV == null), y4(!this.paused);
            let {
                socket: Q,
                llhttp: B
            } = this;
            if (A.length > oaA) {
                if (fy) B.free(fy);
                oaA = Math.ceil(A.length / 4096) * 4096, fy = B.malloc(oaA)
            }
            new Uint8Array(B.memory.buffer, fy, oaA).set(A);
            try {
                let G;
                try {
                    by = A, zV = this, G = B.llhttp_execute(this.ptr, fy, A.length)
                } catch (Y) {
                    throw Y
                } finally {
                    zV = null, by = null
                }
                let Z = B.llhttp_get_error_pos(this.ptr) - fy;
                if (G === ky.ERROR.PAUSED_UPGRADE) this.onUpgrade(A.slice(Z));
                else if (G === ky.ERROR.PAUSED) this.paused = !0, Q.unshift(A.slice(Z));
                else if (G !== ky.ERROR.OK) {
                    let Y = B.llhttp_get_error_reason(this.ptr),
                        J = "";
                    if (Y) {
                        let X = new Uint8Array(B.memory.buffer, Y).indexOf(0);
                        J = "Response does not match the HTTP/1.1 protocol (" + Buffer.from(B.memory.buffer, Y, X).toString() + ")"
                    }
                    throw new iG8(J, ky.ERROR[G], A.slice(Z))
                }
            } catch (G) {
                L6.destroy(Q, G)
            }
        }
        destroy() {
            y4(this.ptr != null), y4(zV == null), this.llhttp.llhttp_free(this.ptr), this.ptr = null, this.timeout && Tf1.clearTimeout(this.timeout), this.timeout = null, this.timeoutValue = null, this.timeoutType = null, this.paused = !1
        }
        onStatus(A) {
            this.statusText = A.toString()
        }
        onMessageBegin() {
            let {
                socket: A,
                client: Q
            } = this;
            if (A.destroyed) return -1;
            let B = Q[vj][Q[WM]];
            if (!B) return -1;
            B.onResponseStarted()
        }
        onHeaderField(A) {
            let Q = this.headers.length;
            if ((Q & 1) === 0) this.headers.push(A);
            else this.headers[Q - 1] = Buffer.concat([this.headers[Q - 1], A]);
            this.trackHeader(A.length)
        }
        onHeaderValue(A) {
            let Q = this.headers.length;
            if ((Q & 1) === 1) this.headers.push(A), Q += 1;
            else this.headers[Q - 1] = Buffer.concat([this.headers[Q - 1], A]);
            let B = this.headers[Q - 2];
            if (B.length === 10) {
                let G = L6.bufferToLowerCasedHeaderName(B);
                if (G === "keep-alive") this.keepAlive += A.toString();
                else if (G === "connection") this.connection += A.toString()
            } else if (B.length === 14 && L6.bufferToLowerCasedHeaderName(B) === "content-length") this.contentLength += A.toString();
            this.trackHeader(A.length)
        }
        trackHeader(A) {
            if (this.headersSize += A, this.headersSize >= this.headersMaxSize) L6.destroy(this.socket, new cG8)
        }
        onUpgrade(A) {
            let {
                upgrade: Q,
                client: B,
                socket: G,
                headers: Z,
                statusCode: Y
            } = this;
            y4(Q), y4(B[fGA] === G), y4(!G.destroyed), y4(!this.paused), y4((Z.length & 1) === 0);
            let J = B[vj][B[WM]];
            y4(J), y4(J.upgrade || J.method === "CONNECT"), this.statusCode = null, this.statusText = "", this.shouldKeepAlive = null, this.headers = [], this.headersSize = 0, G.unshift(A), G[XI].destroy(), G[XI] = null, G[yf1] = null, G[KM] = null, JZ8(G), B[fGA] = null, B[WgQ] = null, B[vj][B[WM]++] = null, B.emit("disconnect", B[IgQ], [B], new bGA("upgrade"));
            try {
                J.onUpgrade(Y, Z, G)
            } catch (X) {
                L6.destroy(G, X)
            }
            B[hl]()
        }
        onHeadersComplete(A, Q, B) {
            let {
                client: G,
                socket: Z,
                headers: Y,
                statusText: J
            } = this;
            if (Z.destroyed) return -1;
            let X = G[vj][G[WM]];
            if (!X) return -1;
            if (y4(!this.upgrade), y4(this.statusCode < 200), A === 100) return L6.destroy(Z, new taA("bad response", L6.getSocketInfo(Z))), -1;
            if (Q && !X.upgrade) return L6.destroy(Z, new taA("bad upgrade", L6.getSocketInfo(Z))), -1;
            if (y4(this.timeoutType === hGA), this.statusCode = A, this.shouldKeepAlive = B || X.method === "HEAD" && !Z[kU] && this.connection.toLowerCase() === "keep-alive", this.statusCode >= 200) {
                let W = X.bodyTimeout != null ? X.bodyTimeout : G[QZ8];
                this.setTimeout(W, saA)
            } else if (this.timeout) {
                if (this.timeout.refresh) this.timeout.refresh()
            }
            if (X.method === "CONNECT") return y4(G[fE] === 1), this.upgrade = !0, 2;
            if (Q) return y4(G[fE] === 1), this.upgrade = !0, 2;
            if (y4((this.headers.length & 1) === 0), this.headers = [], this.headersSize = 0, this.shouldKeepAlive && G[raA]) {
                let W = this.keepAlive ? L6.parseKeepAliveTimeout(this.keepAlive) : null;
                if (W != null) {
                    let K = Math.min(W - G[eG8], G[tG8]);
                    if (K <= 0) Z[kU] = !0;
                    else G[eaA] = K
                } else G[eaA] = G[oG8]
            } else Z[kU] = !0;
            let I = X.onHeaders(A, Y, this.resume, J) === !1;
            if (X.aborted) return -1;
            if (X.method === "HEAD") return 1;
            if (A < 200) return 1;
            if (Z[LwA]) Z[LwA] = !1, G[hl]();
            return I ? ky.ERROR.PAUSED : 0
        }
        onBody(A) {
            let {
                client: Q,
                socket: B,
                statusCode: G,
                maxResponseSize: Z
            } = this;
            if (B.destroyed) return -1;
            let Y = Q[vj][Q[WM]];
            if (y4(Y), y4(this.timeoutType === saA), this.timeout) {
                if (this.timeout.refresh) this.timeout.refresh()
            }
            if (y4(G >= 200), Z > -1 && this.bytesRead + A.length > Z) return L6.destroy(B, new nG8), -1;
            if (this.bytesRead += A.length, Y.onData(A) === !1) return ky.ERROR.PAUSED
        }
        onMessageComplete() {
            let {
                client: A,
                socket: Q,
                statusCode: B,
                upgrade: G,
                headers: Z,
                contentLength: Y,
                bytesRead: J,
                shouldKeepAlive: X
            } = this;
            if (Q.destroyed && (!B || X)) return -1;
            if (G) return;
            y4(B >= 100), y4((this.headers.length & 1) === 0);
            let I = A[vj][A[WM]];
            if (y4(I), this.statusCode = null, this.statusText = "", this.bytesRead = 0, this.contentLength = "", this.keepAlive = "", this.connection = "", this.headers = [], this.headersSize = 0, B < 200) return;
            if (I.method !== "HEAD" && Y && J !== parseInt(Y, 10)) return L6.destroy(Q, new dG8), -1;
            if (I.onComplete(Z), A[vj][A[WM]++] = null, Q[gl]) return y4(A[fE] === 0), L6.destroy(Q, new bGA("reset")), ky.ERROR.PAUSED;
            else if (!X) return L6.destroy(Q, new bGA("reset")), ky.ERROR.PAUSED;
            else if (Q[kU] && A[fE] === 0) return L6.destroy(Q, new bGA("reset")), ky.ERROR.PAUSED;
            else if (A[raA] == null || A[raA] === 1) setImmediate(() => A[hl]());
            else A[hl]()
        }
    }

    function ZgQ(A) {
        let {
            socket: Q,
            timeoutType: B,
            client: G,
            paused: Z
        } = A.deref();
        if (B === hGA) {
            if (!Q[gl] || Q.writableNeedDrain || G[fE] > 1) y4(!Z, "cannot be paused while waiting for headers"), L6.destroy(Q, new pG8)
        } else if (B === saA) {
            if (!Z) L6.destroy(Q, new lG8)
        } else if (B === bf1) y4(G[fE] === 0 && G[eaA]), L6.destroy(Q, new bGA("socket idle timeout"))
    }
    async function WZ8(A, Q) {
        if (A[fGA] = Q, !xf1) xf1 = await kf1, kf1 = null;
        Q[qwA] = !1, Q[gl] = !1, Q[kU] = !1, Q[LwA] = !1, Q[XI] = new KgQ(A, Q, xf1), aaA(Q, "error", function(G) {
            y4(G.code !== "ERR_TLS_CERT_ALTNAME_INVALID");
            let Z = this[XI];
            if (G.code === "ECONNRESET" && Z.statusCode && !Z.shouldKeepAlive) {
                Z.onMessageComplete();
                return
            }
            this[KM] = G, this[yf1][ZZ8](G)
        }), aaA(Q, "readable", function() {
            let G = this[XI];
            if (G) G.readMore()
        }), aaA(Q, "end", function() {
            let G = this[XI];
            if (G.statusCode && !G.shouldKeepAlive) {
                G.onMessageComplete();
                return
            }
            L6.destroy(this, new taA("other side closed", L6.getSocketInfo(this)))
        }), aaA(Q, "close", function() {
            let G = this[yf1],
                Z = this[XI];
            if (Z) {
                if (!this[KM] && Z.statusCode && !Z.shouldKeepAlive) Z.onMessageComplete();
                this[XI].destroy(), this[XI] = null
            }
            let Y = this[KM] || new taA("closed", L6.getSocketInfo(this));
            if (G[fGA] = null, G[WgQ] = null, G.destroyed) {
                y4(G[aG8] === 0);
                let J = G[vj].splice(G[WM]);
                for (let X = 0; X < J.length; X++) {
                    let I = J[X];
                    L6.errorRequest(G, I, Y)
                }
            } else if (G[fE] > 0 && Y.code !== "UND_ERR_INFO") {
                let J = G[vj][G[WM]];
                G[vj][G[WM]++] = null, L6.errorRequest(G, J, Y)
            }
            G[sG8] = G[WM], y4(G[fE] === 0), G.emit("disconnect", G[IgQ], [G], Y), G[hl]()
        });
        let B = !1;
        return Q.on("close", () => {
            B = !0
        }), {
            version: "h1",
            defaultPipelining: 1,
            write(...G) {
                return HZ8(A, ...G)
            },
            resume() {
                KZ8(A)
            },
            destroy(G, Z) {
                if (B) queueMicrotask(Z);
                else Q.destroy(G).on("close", Z)
            },
            get destroyed() {
                return Q.destroyed
            },
            busy(G) {
                if (Q[gl] || Q[kU] || Q[LwA]) return !0;
                if (G) {
                    if (A[fE] > 0 && !G.idempotent) return !0;
                    if (A[fE] > 0 && (G.upgrade || G.method === "CONNECT")) return !0;
                    if (A[fE] > 0 && L6.bodyLength(G.body) !== 0 && (L6.isStream(G.body) || L6.isAsyncIterable(G.body) || L6.isFormDataLike(G.body))) return !0
                }
                return !1
            }
        }
    }

    function KZ8(A) {
        let Q = A[fGA];
        if (Q && !Q.destroyed) {
            if (A[BgQ] === 0) {
                if (!Q[qwA] && Q.unref) Q.unref(), Q[qwA] = !0
            } else if (Q[qwA] && Q.ref) Q.ref(), Q[qwA] = !1;
            if (A[BgQ] === 0) {
                if (Q[XI].timeoutType !== bf1) Q[XI].setTimeout(A[eaA], bf1)
            } else if (A[fE] > 0 && Q[XI].statusCode < 200) {
                if (Q[XI].timeoutType !== hGA) {
                    let B = A[vj][A[WM]],
                        G = B.headersTimeout != null ? B.headersTimeout : A[AZ8];
                    Q[XI].setTimeout(G, hGA)
                }
            }
        }
    }

    function VZ8(A) {
        return A !== "GET" && A !== "HEAD" && A !== "OPTIONS" && A !== "TRACE" && A !== "CONNECT"
    }

    function HZ8(A, Q) {
        let {
            method: B,
            path: G,
            host: Z,
            upgrade: Y,
            blocking: J,
            reset: X
        } = Q, {
            body: I,
            headers: W,
            contentLength: K
        } = Q, V = B === "PUT" || B === "POST" || B === "PATCH" || B === "QUERY" || B === "PROPFIND" || B === "PROPPATCH";
        if (L6.isFormDataLike(I)) {
            if (!Sf1) Sf1 = kGA().extractBody;
            let [z, $] = Sf1(I);
            if (Q.contentType == null) W.push("content-type", $);
            I = z.stream, K = z.length
        } else if (L6.isBlobLike(I) && Q.contentType == null && I.type) W.push("content-type", I.type);
        if (I && typeof I.read === "function") I.read(0);
        let H = L6.bodyLength(I);
        if (K = H ?? K, K === null) K = Q.contentLength;
        if (K === 0 && !V) K = null;
        if (VZ8(B) && K > 0 && Q.contentLength !== null && Q.contentLength !== K) {
            if (A[vf1]) return L6.errorRequest(A, Q, new cAA), !1;
            process.emitWarning(new cAA)
        }
        let D = A[fGA],
            F = (z) => {
                if (Q.aborted || Q.completed) return;
                L6.errorRequest(A, Q, z || new XgQ), L6.destroy(I), L6.destroy(D, new bGA("aborted"))
            };
        try {
            Q.onConnect(F)
        } catch (z) {
            L6.errorRequest(A, Q, z)
        }
        if (Q.aborted) return !1;
        if (B === "HEAD") D[kU] = !0;
        if (Y || B === "CONNECT") D[kU] = !0;
        if (X != null) D[kU] = X;
        if (A[GgQ] && D[BZ8]++ >= A[GgQ]) D[kU] = !0;
        if (J) D[LwA] = !0;
        let E = `${B} ${G} HTTP/1.1\r
`;
        if (typeof Z === "string") E += `host: ${Z}\r
`;
        else E += A[rG8];
        if (Y) E += `connection: upgrade\r
upgrade: ${Y}\r
`;
        else if (A[raA] && !D[kU]) E += `connection: keep-alive\r
`;
        else E += `connection: close\r
`;
        if (Array.isArray(W))
            for (let z = 0; z < W.length; z += 2) {
                let $ = W[z + 0],
                    L = W[z + 1];
                if (Array.isArray(L))
                    for (let N = 0; N < L.length; N++) E += `${$}: ${L[N]}\r
`;
                else E += `${$}: ${L}\r
`
            }
        if (QgQ.sendHeaders.hasSubscribers) QgQ.sendHeaders.publish({
            request: Q,
            headers: E,
            socket: D
        });
        if (!I || H === 0) YgQ(F, null, A, Q, D, K, E, V);
        else if (L6.isBuffer(I)) YgQ(F, I, A, Q, D, K, E, V);
        else if (L6.isBlobLike(I))
            if (typeof I.stream === "function") JgQ(F, I.stream(), A, Q, D, K, E, V);
            else FZ8(F, I, A, Q, D, K, E, V);
        else if (L6.isStream(I)) DZ8(F, I, A, Q, D, K, E, V);
        else if (L6.isIterable(I)) JgQ(F, I, A, Q, D, K, E, V);
        else y4(!1);
        return !0
    }

    function DZ8(A, Q, B, G, Z, Y, J, X) {
        y4(Y !== 0 || B[fE] === 0, "stream body cannot be pipelined");
        let I = !1,
            W = new ff1({
                abort: A,
                socket: Z,
                request: G,
                contentLength: Y,
                client: B,
                expectsPayload: X,
                header: J
            }),
            K = function(F) {
                if (I) return;
                try {
                    if (!W.write(F) && this.pause) this.pause()
                } catch (E) {
                    L6.destroy(this, E)
                }
            },
            V = function() {
                if (I) return;
                if (Q.resume) Q.resume()
            },
            H = function() {
                if (queueMicrotask(() => {
                        Q.removeListener("error", D)
                    }), !I) {
                    let F = new XgQ;
                    queueMicrotask(() => D(F))
                }
            },
            D = function(F) {
                if (I) return;
                if (I = !0, y4(Z.destroyed || Z[gl] && B[fE] <= 1), Z.off("drain", V).off("error", D), Q.removeListener("data", K).removeListener("end", D).removeListener("close", H), !F) try {
                    W.end()
                } catch (E) {
                    F = E
                }
                if (W.destroy(F), F && (F.code !== "UND_ERR_INFO" || F.message !== "reset")) L6.destroy(Q, F);
                else L6.destroy(Q)
            };
        if (Q.on("data", K).on("end", D).on("error", D).on("close", H), Q.resume) Q.resume();
        if (Z.on("drain", V).on("error", D), Q.errorEmitted ?? Q.errored) setImmediate(() => D(Q.errored));
        else if (Q.endEmitted ?? Q.readableEnded) setImmediate(() => D(null));
        if (Q.closeEmitted ?? Q.closed) setImmediate(H)
    }

    function YgQ(A, Q, B, G, Z, Y, J, X) {
        try {
            if (!Q)
                if (Y === 0) Z.write(`${J}content-length: 0\r
\r
`, "latin1");
                else y4(Y === null, "no body must not have content length"), Z.write(`${J}\r
`, "latin1");
            else if (L6.isBuffer(Q)) {
                if (y4(Y === Q.byteLength, "buffer body must have content length"), Z.cork(), Z.write(`${J}content-length: ${Y}\r
\r
`, "latin1"), Z.write(Q), Z.uncork(), G.onBodySent(Q), !X && G.reset !== !1) Z[kU] = !0
            }
            G.onRequestSent(), B[hl]()
        } catch (I) {
            A(I)
        }
    }
    async function FZ8(A, Q, B, G, Z, Y, J, X) {
        y4(Y === Q.size, "blob body must have content length");
        try {
            if (Y != null && Y !== Q.size) throw new cAA;
            let I = Buffer.from(await Q.arrayBuffer());
            if (Z.cork(), Z.write(`${J}content-length: ${Y}\r
\r
`, "latin1"), Z.write(I), Z.uncork(), G.onBodySent(I), G.onRequestSent(), !X && G.reset !== !1) Z[kU] = !0;
            B[hl]()
        } catch (I) {
            A(I)
        }
    }
    async function JgQ(A, Q, B, G, Z, Y, J, X) {
        y4(Y !== 0 || B[fE] === 0, "iterator body cannot be pipelined");
        let I = null;

        function W() {
            if (I) {
                let H = I;
                I = null, H()
            }
        }
        let K = () => new Promise((H, D) => {
            if (y4(I === null), Z[KM]) D(Z[KM]);
            else I = H
        });
        Z.on("close", W).on("drain", W);
        let V = new ff1({
            abort: A,
            socket: Z,
            request: G,
            contentLength: Y,
            client: B,
            expectsPayload: X,
            header: J
        });
        try {
            for await (let H of Q) {
                if (Z[KM]) throw Z[KM];
                if (!V.write(H)) await K()
            }
            V.end()
        } catch (H) {
            V.destroy(H)
        } finally {
            Z.off("close", W).off("drain", W)
        }
    }
    class ff1 {
        constructor({
            abort: A,
            socket: Q,
            request: B,
            contentLength: G,
            client: Z,
            expectsPayload: Y,
            header: J
        }) {
            this.socket = Q, this.request = B, this.contentLength = G, this.client = Z, this.bytesWritten = 0, this.expectsPayload = Y, this.header = J, this.abort = A, Q[gl] = !0
        }
        write(A) {
            let {
                socket: Q,
                request: B,
                contentLength: G,
                client: Z,
                bytesWritten: Y,
                expectsPayload: J,
                header: X
            } = this;
            if (Q[KM]) throw Q[KM];
            if (Q.destroyed) return !1;
            let I = Buffer.byteLength(A);
            if (!I) return !0;
            if (G !== null && Y + I > G) {
                if (Z[vf1]) throw new cAA;
                process.emitWarning(new cAA)
            }
            if (Q.cork(), Y === 0) {
                if (!J && B.reset !== !1) Q[kU] = !0;
                if (G === null) Q.write(`${X}transfer-encoding: chunked\r
`, "latin1");
                else Q.write(`${X}content-length: ${G}\r
\r
`, "latin1")
            }
            if (G === null) Q.write(`\r
${I.toString(16)}\r
`, "latin1");
            this.bytesWritten += I;
            let W = Q.write(A);
            if (Q.uncork(), B.onBodySent(A), !W) {
                if (Q[XI].timeout && Q[XI].timeoutType === hGA) {
                    if (Q[XI].timeout.refresh) Q[XI].timeout.refresh()
                }
            }
            return W
        }
        end() {
            let {
                socket: A,
                contentLength: Q,
                client: B,
                bytesWritten: G,
                expectsPayload: Z,
                header: Y,
                request: J
            } = this;
            if (J.onRequestSent(), A[gl] = !1, A[KM]) throw A[KM];
            if (A.destroyed) return;
            if (G === 0)
                if (Z) A.write(`${Y}content-length: 0\r
\r
`, "latin1");
                else A.write(`${Y}\r
`, "latin1");
            else if (Q === null) A.write(`\r
0\r
\r
`, "latin1");
            if (Q !== null && G !== Q)
                if (B[vf1]) throw new cAA;
                else process.emitWarning(new cAA);
            if (A[XI].timeout && A[XI].timeoutType === hGA) {
                if (A[XI].timeout.refresh) A[XI].timeout.refresh()
            }
            B[hl]()
        }
        destroy(A) {
            let {
                socket: Q,
                client: B,
                abort: G
            } = this;
            if (Q[gl] = !1, A) y4(B[fE] <= 1, "pipeline should only contain this request"), G(A)
        }
    }
    VgQ.exports = WZ8
});
