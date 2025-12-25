var wgQ = U(($AG, UgQ) => {
    var VM = LA("node:assert"),
        {
            pipeline: EZ8
        } = LA("node:stream"),
        V5 = N3(),
        {
            RequestContentLengthMismatchError: hf1,
            RequestAbortedError: DgQ,
            SocketError: OwA,
            InformationalError: gf1
        } = o7(),
        {
            kUrl: AoA,
            kReset: BoA,
            kClient: gGA,
            kRunning: GoA,
            kPending: zZ8,
            kQueue: ul,
            kPendingIdx: uf1,
            kRunningIdx: kj,
            kError: fj,
            kSocket: TH,
            kStrictContentLength: CZ8,
            kOnError: mf1,
            kMaxConcurrentStreams: $gQ,
            kHTTP2Session: bj,
            kResume: ml,
            kSize: $Z8,
            kHTTPContext: UZ8
        } = bJ(),
        th = Symbol("open streams"),
        FgQ, EgQ = !1,
        QoA;
    try {
        QoA = LA("node:http2")
    } catch {
        QoA = {
            constants: {}
        }
    }
    var {
        constants: {
            HTTP2_HEADER_AUTHORITY: wZ8,
            HTTP2_HEADER_METHOD: qZ8,
            HTTP2_HEADER_PATH: NZ8,
            HTTP2_HEADER_SCHEME: LZ8,
            HTTP2_HEADER_CONTENT_LENGTH: OZ8,
            HTTP2_HEADER_EXPECT: MZ8,
            HTTP2_HEADER_STATUS: RZ8
        }
    } = QoA;

    function _Z8(A) {
        let Q = [];
        for (let [B, G] of Object.entries(A))
            if (Array.isArray(G))
                for (let Z of G) Q.push(Buffer.from(B), Buffer.from(Z));
            else Q.push(Buffer.from(B), Buffer.from(G));
        return Q
    }
    async function jZ8(A, Q) {
        if (A[TH] = Q, !EgQ) EgQ = !0, process.emitWarning("H2 support is experimental, expect them to change at any time.", {
            code: "UNDICI-H2"
        });
        let B = QoA.connect(A[AoA], {
            createConnection: () => Q,
            peerMaxConcurrentStreams: A[$gQ]
        });
        B[th] = 0, B[gGA] = A, B[TH] = Q, V5.addListener(B, "error", PZ8), V5.addListener(B, "frameError", SZ8), V5.addListener(B, "end", xZ8), V5.addListener(B, "goaway", yZ8), V5.addListener(B, "close", function() {
            let {
                [gGA]: Z
            } = this, {
                [TH]: Y
            } = Z, J = this[TH][fj] || this[fj] || new OwA("closed", V5.getSocketInfo(Y));
            if (Z[bj] = null, Z.destroyed) {
                VM(Z[zZ8] === 0);
                let X = Z[ul].splice(Z[kj]);
                for (let I = 0; I < X.length; I++) {
                    let W = X[I];
                    V5.errorRequest(Z, W, J)
                }
            }
        }), B.unref(), A[bj] = B, Q[bj] = B, V5.addListener(Q, "error", function(Z) {
            VM(Z.code !== "ERR_TLS_CERT_ALTNAME_INVALID"), this[fj] = Z, this[gGA][mf1](Z)
        }), V5.addListener(Q, "end", function() {
            V5.destroy(this, new OwA("other side closed", V5.getSocketInfo(this)))
        }), V5.addListener(Q, "close", function() {
            let Z = this[fj] || new OwA("closed", V5.getSocketInfo(this));
            if (A[TH] = null, this[bj] != null) this[bj].destroy(Z);
            A[uf1] = A[kj], VM(A[GoA] === 0), A.emit("disconnect", A[AoA], [A], Z), A[ml]()
        });
        let G = !1;
        return Q.on("close", () => {
            G = !0
        }), {
            version: "h2",
            defaultPipelining: 1 / 0,
            write(...Z) {
                return kZ8(A, ...Z)
            },
            resume() {
                TZ8(A)
            },
            destroy(Z, Y) {
                if (G) queueMicrotask(Y);
                else Q.destroy(Z).on("close", Y)
            },
            get destroyed() {
                return Q.destroyed
            },
            busy() {
                return !1
            }
        }
    }

    function TZ8(A) {
        let Q = A[TH];
        if (Q?.destroyed === !1)
            if (A[$Z8] === 0 && A[$gQ] === 0) Q.unref(), A[bj].unref();
            else Q.ref(), A[bj].ref()
    }

    function PZ8(A) {
        VM(A.code !== "ERR_TLS_CERT_ALTNAME_INVALID"), this[TH][fj] = A, this[gGA][mf1](A)
    }

    function SZ8(A, Q, B) {
        if (B === 0) {
            let G = new gf1(`HTTP/2: "frameError" received - type ${A}, code ${Q}`);
            this[TH][fj] = G, this[gGA][mf1](G)
        }
    }

    function xZ8() {
        let A = new OwA("other side closed", V5.getSocketInfo(this[TH]));
        this.destroy(A), V5.destroy(this[TH], A)
    }

    function yZ8(A) {
        let Q = this[fj] || new OwA(`HTTP/2: "GOAWAY" frame received with code ${A}`, V5.getSocketInfo(this)),
            B = this[gGA];
        if (B[TH] = null, B[UZ8] = null, this[bj] != null) this[bj].destroy(Q), this[bj] = null;
        if (V5.destroy(this[TH], Q), B[kj] < B[ul].length) {
            let G = B[ul][B[kj]];
            B[ul][B[kj]++] = null, V5.errorRequest(B, G, Q), B[uf1] = B[kj]
        }
        VM(B[GoA] === 0), B.emit("disconnect", B[AoA], [B], Q), B[ml]()
    }

    function vZ8(A) {
        return A !== "GET" && A !== "HEAD" && A !== "OPTIONS" && A !== "TRACE" && A !== "CONNECT"
    }

    function kZ8(A, Q) {
        let B = A[bj],
            {
                method: G,
                path: Z,
                host: Y,
                upgrade: J,
                expectContinue: X,
                signal: I,
                headers: W
            } = Q,
            {
                body: K
            } = Q;
        if (J) return V5.errorRequest(A, Q, Error("Upgrade not supported for H2")), !1;
        let V = {};
        for (let M = 0; M < W.length; M += 2) {
            let R = W[M + 0],
                j = W[M + 1];
            if (Array.isArray(j))
                for (let P = 0; P < j.length; P++)
                    if (V[R]) V[R] += `,${j[P]}`;
                    else V[R] = j[P];
            else V[R] = j
        }
        let H, {
            hostname: D,
            port: F
        } = A[AoA];
        V[wZ8] = Y || `${D}${F?`:${F}`:""}`, V[qZ8] = G;
        let E = (M) => {
            if (Q.aborted || Q.completed) return;
            if (M = M || new DgQ, V5.errorRequest(A, Q, M), H != null) V5.destroy(H, M);
            V5.destroy(K, M), A[ul][A[kj]++] = null, A[ml]()
        };
        try {
            Q.onConnect(E)
        } catch (M) {
            V5.errorRequest(A, Q, M)
        }
        if (Q.aborted) return !1;
        if (G === "CONNECT") {
            if (B.ref(), H = B.request(V, {
                    endStream: !1,
                    signal: I
                }), H.id && !H.pending) Q.onUpgrade(null, null, H), ++B[th], A[ul][A[kj]++] = null;
            else H.once("ready", () => {
                Q.onUpgrade(null, null, H), ++B[th], A[ul][A[kj]++] = null
            });
            return H.once("close", () => {
                if (B[th] -= 1, B[th] === 0) B.unref()
            }), !0
        }
        V[NZ8] = Z, V[LZ8] = "https";
        let z = G === "PUT" || G === "POST" || G === "PATCH";
        if (K && typeof K.read === "function") K.read(0);
        let $ = V5.bodyLength(K);
        if (V5.isFormDataLike(K)) {
            FgQ ??= kGA().extractBody;
            let [M, R] = FgQ(K);
            V["content-type"] = R, K = M.stream, $ = M.length
        }
        if ($ == null) $ = Q.contentLength;
        if ($ === 0 || !z) $ = null;
        if (vZ8(G) && $ > 0 && Q.contentLength != null && Q.contentLength !== $) {
            if (A[CZ8]) return V5.errorRequest(A, Q, new hf1), !1;
            process.emitWarning(new hf1)
        }
        if ($ != null) VM(K, "no body must not have content length"), V[OZ8] = `${$}`;
        B.ref();
        let L = G === "GET" || G === "HEAD" || K === null;
        if (X) V[MZ8] = "100-continue", H = B.request(V, {
            endStream: L,
            signal: I
        }), H.once("continue", N);
        else H = B.request(V, {
            endStream: L,
            signal: I
        }), N();
        return ++B[th], H.once("response", (M) => {
            let {
                [RZ8]: R, ...j
            } = M;
            if (Q.onResponseStarted(), Q.aborted) {
                let P = new DgQ;
                V5.errorRequest(A, Q, P), V5.destroy(H, P);
                return
            }
            if (Q.onHeaders(Number(R), _Z8(j), H.resume.bind(H), "") === !1) H.pause();
            H.on("data", (P) => {
                if (Q.onData(P) === !1) H.pause()
            })
        }), H.once("end", () => {
            if (H.state?.state == null || H.state.state < 6) Q.onComplete([]);
            if (B[th] === 0) B.unref();
            E(new gf1("HTTP/2: stream half-closed (remote)")), A[ul][A[kj]++] = null, A[uf1] = A[kj], A[ml]()
        }), H.once("close", () => {
            if (B[th] -= 1, B[th] === 0) B.unref()
        }), H.once("error", function(M) {
            E(M)
        }), H.once("frameError", (M, R) => {
            E(new gf1(`HTTP/2: "frameError" received - type ${M}, code ${R}`))
        }), !0;

        function N() {
            if (!K || $ === 0) zgQ(E, H, null, A, Q, A[TH], $, z);
            else if (V5.isBuffer(K)) zgQ(E, H, K, A, Q, A[TH], $, z);
            else if (V5.isBlobLike(K))
                if (typeof K.stream === "function") CgQ(E, H, K.stream(), A, Q, A[TH], $, z);
                else fZ8(E, H, K, A, Q, A[TH], $, z);
            else if (V5.isStream(K)) bZ8(E, A[TH], z, H, K, A, Q, $);
            else if (V5.isIterable(K)) CgQ(E, H, K, A, Q, A[TH], $, z);
            else VM(!1)
        }
    }

    function zgQ(A, Q, B, G, Z, Y, J, X) {
        try {
            if (B != null && V5.isBuffer(B)) VM(J === B.byteLength, "buffer body must have content length"), Q.cork(), Q.write(B), Q.uncork(), Q.end(), Z.onBodySent(B);
            if (!X) Y[BoA] = !0;
            Z.onRequestSent(), G[ml]()
        } catch (I) {
            A(I)
        }
    }

    function bZ8(A, Q, B, G, Z, Y, J, X) {
        VM(X !== 0 || Y[GoA] === 0, "stream body cannot be pipelined");
        let I = EZ8(Z, G, (K) => {
            if (K) V5.destroy(I, K), A(K);
            else {
                if (V5.removeAllListeners(I), J.onRequestSent(), !B) Q[BoA] = !0;
                Y[ml]()
            }
        });
        V5.addListener(I, "data", W);

        function W(K) {
            J.onBodySent(K)
        }
    }
    async function fZ8(A, Q, B, G, Z, Y, J, X) {
        VM(J === B.size, "blob body must have content length");
        try {
            if (J != null && J !== B.size) throw new hf1;
            let I = Buffer.from(await B.arrayBuffer());
            if (Q.cork(), Q.write(I), Q.uncork(), Q.end(), Z.onBodySent(I), Z.onRequestSent(), !X) Y[BoA] = !0;
            G[ml]()
        } catch (I) {
            A(I)
        }
    }
    async function CgQ(A, Q, B, G, Z, Y, J, X) {
        VM(J !== 0 || G[GoA] === 0, "iterator body cannot be pipelined");
        let I = null;

        function W() {
            if (I) {
                let V = I;
                I = null, V()
            }
        }
        let K = () => new Promise((V, H) => {
            if (VM(I === null), Y[fj]) H(Y[fj]);
            else I = V
        });
        Q.on("close", W).on("drain", W);
        try {
            for await (let V of B) {
                if (Y[fj]) throw Y[fj];
                let H = Q.write(V);
                if (Z.onBodySent(V), !H) await K()
            }
            if (Q.end(), Z.onRequestSent(), !X) Y[BoA] = !0;
            G[ml]()
        } catch (V) {
            A(V)
        } finally {
            Q.off("close", W).off("drain", W)
        }
    }
    UgQ.exports = jZ8
});
