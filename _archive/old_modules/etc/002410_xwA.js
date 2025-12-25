var xwA = U((qAG, bgQ) => {
    var eh = LA("node:assert"),
        SgQ = LA("node:net"),
        lZ8 = LA("node:http"),
        lAA = N3(),
        {
            channels: uGA
        } = NGA(),
        iZ8 = CfQ(),
        nZ8 = RGA(),
        {
            InvalidArgumentError: BW,
            InformationalError: aZ8,
            ClientDestroyedError: oZ8
        } = o7(),
        rZ8 = DwA(),
        {
            kUrl: gy,
            kServerName: dl,
            kClient: sZ8,
            kBusy: cf1,
            kConnect: tZ8,
            kResuming: iAA,
            kRunning: PwA,
            kPending: SwA,
            kSize: TwA,
            kQueue: hj,
            kConnected: eZ8,
            kConnecting: mGA,
            kNeedDrain: cl,
            kKeepAliveDefaultTimeout: RgQ,
            kHostHeader: AY8,
            kPendingIdx: gj,
            kRunningIdx: Ag,
            kError: QY8,
            kPipelining: JoA,
            kKeepAliveTimeoutValue: BY8,
            kMaxHeadersSize: GY8,
            kKeepAliveMaxTimeout: ZY8,
            kKeepAliveTimeoutThreshold: YY8,
            kHeadersTimeout: JY8,
            kBodyTimeout: XY8,
            kStrictContentLength: IY8,
            kConnector: RwA,
            kMaxRedirections: WY8,
            kMaxRequests: lf1,
            kCounter: KY8,
            kClose: VY8,
            kDestroy: HY8,
            kDispatch: DY8,
            kInterceptors: _gQ,
            kLocalAddress: _wA,
            kMaxResponseSize: FY8,
            kOnError: EY8,
            kHTTPContext: GW,
            kMaxConcurrentStreams: zY8,
            kResume: jwA
        } = bJ(),
        CY8 = HgQ(),
        $Y8 = wgQ(),
        jgQ = !1,
        pl = Symbol("kClosedResolve"),
        TgQ = () => {};

    function xgQ(A) {
        return A[JoA] ?? A[GW]?.defaultPipelining ?? 1
    }
    class ygQ extends nZ8 {
        constructor(A, {
            interceptors: Q,
            maxHeaderSize: B,
            headersTimeout: G,
            socketTimeout: Z,
            requestTimeout: Y,
            connectTimeout: J,
            bodyTimeout: X,
            idleTimeout: I,
            keepAlive: W,
            keepAliveTimeout: K,
            maxKeepAliveTimeout: V,
            keepAliveMaxTimeout: H,
            keepAliveTimeoutThreshold: D,
            socketPath: F,
            pipelining: E,
            tls: z,
            strictContentLength: $,
            maxCachedSessions: L,
            maxRedirections: N,
            connect: M,
            maxRequestsPerClient: R,
            localAddress: j,
            maxResponseSize: P,
            autoSelectFamily: b,
            autoSelectFamilyAttemptTimeout: S,
            maxConcurrentStreams: u,
            allowH2: g
        } = {}) {
            super();
            if (W !== void 0) throw new BW("unsupported keepAlive, use pipelining=0 instead");
            if (Z !== void 0) throw new BW("unsupported socketTimeout, use headersTimeout & bodyTimeout instead");
            if (Y !== void 0) throw new BW("unsupported requestTimeout, use headersTimeout & bodyTimeout instead");
            if (I !== void 0) throw new BW("unsupported idleTimeout, use keepAliveTimeout instead");
            if (V !== void 0) throw new BW("unsupported maxKeepAliveTimeout, use keepAliveMaxTimeout instead");
            if (B != null && !Number.isFinite(B)) throw new BW("invalid maxHeaderSize");
            if (F != null && typeof F !== "string") throw new BW("invalid socketPath");
            if (J != null && (!Number.isFinite(J) || J < 0)) throw new BW("invalid connectTimeout");
            if (K != null && (!Number.isFinite(K) || K <= 0)) throw new BW("invalid keepAliveTimeout");
            if (H != null && (!Number.isFinite(H) || H <= 0)) throw new BW("invalid keepAliveMaxTimeout");
            if (D != null && !Number.isFinite(D)) throw new BW("invalid keepAliveTimeoutThreshold");
            if (G != null && (!Number.isInteger(G) || G < 0)) throw new BW("headersTimeout must be a positive integer or zero");
            if (X != null && (!Number.isInteger(X) || X < 0)) throw new BW("bodyTimeout must be a positive integer or zero");
            if (M != null && typeof M !== "function" && typeof M !== "object") throw new BW("connect must be a function or an object");
            if (N != null && (!Number.isInteger(N) || N < 0)) throw new BW("maxRedirections must be a positive number");
            if (R != null && (!Number.isInteger(R) || R < 0)) throw new BW("maxRequestsPerClient must be a positive number");
            if (j != null && (typeof j !== "string" || SgQ.isIP(j) === 0)) throw new BW("localAddress must be valid string IP address");
            if (P != null && (!Number.isInteger(P) || P < -1)) throw new BW("maxResponseSize must be a positive number");
            if (S != null && (!Number.isInteger(S) || S < -1)) throw new BW("autoSelectFamilyAttemptTimeout must be a positive number");
            if (g != null && typeof g !== "boolean") throw new BW("allowH2 must be a valid boolean value");
            if (u != null && (typeof u !== "number" || u < 1)) throw new BW("maxConcurrentStreams must be a positive integer, greater than 0");
            if (typeof M !== "function") M = rZ8({
                ...z,
                maxCachedSessions: L,
                allowH2: g,
                socketPath: F,
                timeout: J,
                ...b ? {
                    autoSelectFamily: b,
                    autoSelectFamilyAttemptTimeout: S
                } : void 0,
                ...M
            });
            if (Q?.Client && Array.isArray(Q.Client)) {
                if (this[_gQ] = Q.Client, !jgQ) jgQ = !0, process.emitWarning("Client.Options#interceptor is deprecated. Use Dispatcher#compose instead.", {
                    code: "UNDICI-CLIENT-INTERCEPTOR-DEPRECATED"
                })
            } else this[_gQ] = [UY8({
                maxRedirections: N
            })];
            this[gy] = lAA.parseOrigin(A), this[RwA] = M, this[JoA] = E != null ? E : 1, this[GY8] = B || lZ8.maxHeaderSize, this[RgQ] = K == null ? 4000 : K, this[ZY8] = H == null ? 600000 : H, this[YY8] = D == null ? 2000 : D, this[BY8] = this[RgQ], this[dl] = null, this[_wA] = j != null ? j : null, this[iAA] = 0, this[cl] = 0, this[AY8] = `host: ${this[gy].hostname}${this[gy].port?`:${this[gy].port}`:""}\r
`, this[XY8] = X != null ? X : 300000, this[JY8] = G != null ? G : 300000, this[IY8] = $ == null ? !0 : $, this[WY8] = N, this[lf1] = R, this[pl] = null, this[FY8] = P > -1 ? P : -1, this[zY8] = u != null ? u : 100, this[GW] = null, this[hj] = [], this[Ag] = 0, this[gj] = 0, this[jwA] = (s) => if1(this, s), this[EY8] = (s) => vgQ(this, s)
        }
        get pipelining() {
            return this[JoA]
        }
        set pipelining(A) {
            this[JoA] = A, this[jwA](!0)
        }
        get[SwA]() {
            return this[hj].length - this[gj]
        }
        get[PwA]() {
            return this[gj] - this[Ag]
        }
        get[TwA]() {
            return this[hj].length - this[Ag]
        }
        get[eZ8]() {
            return !!this[GW] && !this[mGA] && !this[GW].destroyed
        }
        get[cf1]() {
            return Boolean(this[GW]?.busy(null) || this[TwA] >= (xgQ(this) || 1) || this[SwA] > 0)
        } [tZ8](A) {
            kgQ(this), this.once("connect", A)
        } [DY8](A, Q) {
            let B = A.origin || this[gy].origin,
                G = new iZ8(B, A, Q);
            if (this[hj].push(G), this[iAA]);
            else if (lAA.bodyLength(G.body) == null && lAA.isIterable(G.body)) this[iAA] = 1, queueMicrotask(() => if1(this));
            else this[jwA](!0);
            if (this[iAA] && this[cl] !== 2 && this[cf1]) this[cl] = 2;
            return this[cl] < 2
        }
        async [VY8]() {
            return new Promise((A) => {
                if (this[TwA]) this[pl] = A;
                else A(null)
            })
        }
        async [HY8](A) {
            return new Promise((Q) => {
                let B = this[hj].splice(this[gj]);
                for (let Z = 0; Z < B.length; Z++) {
                    let Y = B[Z];
                    lAA.errorRequest(this, Y, A)
                }
                let G = () => {
                    if (this[pl]) this[pl](), this[pl] = null;
                    Q(null)
                };
                if (this[GW]) this[GW].destroy(A, G), this[GW] = null;
                else queueMicrotask(G);
                this[jwA]()
            })
        }
    }
    var UY8 = YoA();

    function vgQ(A, Q) {
        if (A[PwA] === 0 && Q.code !== "UND_ERR_INFO" && Q.code !== "UND_ERR_SOCKET") {
            eh(A[gj] === A[Ag]);
            let B = A[hj].splice(A[Ag]);
            for (let G = 0; G < B.length; G++) {
                let Z = B[G];
                lAA.errorRequest(A, Z, Q)
            }
            eh(A[TwA] === 0)
        }
    }
    async function kgQ(A) {
        eh(!A[mGA]), eh(!A[GW]);
        let {
            host: Q,
            hostname: B,
            protocol: G,
            port: Z
        } = A[gy];
        if (B[0] === "[") {
            let Y = B.indexOf("]");
            eh(Y !== -1);
            let J = B.substring(1, Y);
            eh(SgQ.isIP(J)), B = J
        }
        if (A[mGA] = !0, uGA.beforeConnect.hasSubscribers) uGA.beforeConnect.publish({
            connectParams: {
                host: Q,
                hostname: B,
                protocol: G,
                port: Z,
                version: A[GW]?.version,
                servername: A[dl],
                localAddress: A[_wA]
            },
            connector: A[RwA]
        });
        try {
            let Y = await new Promise((J, X) => {
                A[RwA]({
                    host: Q,
                    hostname: B,
                    protocol: G,
                    port: Z,
                    servername: A[dl],
                    localAddress: A[_wA]
                }, (I, W) => {
                    if (I) X(I);
                    else J(W)
                })
            });
            if (A.destroyed) {
                lAA.destroy(Y.on("error", TgQ), new oZ8);
                return
            }
            eh(Y);
            try {
                A[GW] = Y.alpnProtocol === "h2" ? await $Y8(A, Y) : await CY8(A, Y)
            } catch (J) {
                throw Y.destroy().on("error", TgQ), J
            }
            if (A[mGA] = !1, Y[KY8] = 0, Y[lf1] = A[lf1], Y[sZ8] = A, Y[QY8] = null, uGA.connected.hasSubscribers) uGA.connected.publish({
                connectParams: {
                    host: Q,
                    hostname: B,
                    protocol: G,
                    port: Z,
                    version: A[GW]?.version,
                    servername: A[dl],
                    localAddress: A[_wA]
                },
                connector: A[RwA],
                socket: Y
            });
            A.emit("connect", A[gy], [A])
        } catch (Y) {
            if (A.destroyed) return;
            if (A[mGA] = !1, uGA.connectError.hasSubscribers) uGA.connectError.publish({
                connectParams: {
                    host: Q,
                    hostname: B,
                    protocol: G,
                    port: Z,
                    version: A[GW]?.version,
                    servername: A[dl],
                    localAddress: A[_wA]
                },
                connector: A[RwA],
                error: Y
            });
            if (Y.code === "ERR_TLS_CERT_ALTNAME_INVALID") {
                eh(A[PwA] === 0);
                while (A[SwA] > 0 && A[hj][A[gj]].servername === A[dl]) {
                    let J = A[hj][A[gj]++];
                    lAA.errorRequest(A, J, Y)
                }
            } else vgQ(A, Y);
            A.emit("connectionError", A[gy], [A], Y)
        }
        A[jwA]()
    }

    function PgQ(A) {
        A[cl] = 0, A.emit("drain", A[gy], [A])
    }

    function if1(A, Q) {
        if (A[iAA] === 2) return;
        if (A[iAA] = 2, wY8(A, Q), A[iAA] = 0, A[Ag] > 256) A[hj].splice(0, A[Ag]), A[gj] -= A[Ag], A[Ag] = 0
    }

    function wY8(A, Q) {
        while (!0) {
            if (A.destroyed) {
                eh(A[SwA] === 0);
                return
            }
            if (A[pl] && !A[TwA]) {
                A[pl](), A[pl] = null;
                return
            }
            if (A[GW]) A[GW].resume();
            if (A[cf1]) A[cl] = 2;
            else if (A[cl] === 2) {
                if (Q) A[cl] = 1, queueMicrotask(() => PgQ(A));
                else PgQ(A);
                continue
            }
            if (A[SwA] === 0) return;
            if (A[PwA] >= (xgQ(A) || 1)) return;
            let B = A[hj][A[gj]];
            if (A[gy].protocol === "https:" && A[dl] !== B.servername) {
                if (A[PwA] > 0) return;
                A[dl] = B.servername, A[GW]?.destroy(new aZ8("servername changed"), () => {
                    A[GW] = null, if1(A)
                })
            }
            if (A[mGA]) return;
            if (!A[GW]) {
                kgQ(A);
                return
            }
            if (A[GW].destroyed) return;
            if (A[GW].busy(B)) return;
            if (!B.aborted && A[GW].write(B)) A[gj]++;
            else A[hj].splice(A[gj], 1)
        }
    }
    bgQ.exports = ygQ
});
