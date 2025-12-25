var WwA = U((XM) => {
    var p88 = XM && XM.__createBinding || (Object.create ? function(A, Q, B, G) {
            if (G === void 0) G = B;
            var Z = Object.getOwnPropertyDescriptor(Q, B);
            if (!Z || ("get" in Z ? !Q.__esModule : Z.writable || Z.configurable)) Z = {
                enumerable: !0,
                get: function() {
                    return Q[B]
                }
            };
            Object.defineProperty(A, G, Z)
        } : function(A, Q, B, G) {
            if (G === void 0) G = B;
            A[G] = Q[B]
        }),
        c88 = XM && XM.__setModuleDefault || (Object.create ? function(A, Q) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: Q
            })
        } : function(A, Q) {
            A.default = Q
        }),
        $bQ = XM && XM.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var Q = {};
            if (A != null) {
                for (var B in A)
                    if (B !== "default" && Object.prototype.hasOwnProperty.call(A, B)) p88(Q, A, B)
            }
            return c88(Q, A), Q
        },
        UbQ = XM && XM.__importDefault || function(A) {
            return A && A.__esModule ? A : {
                default: A
            }
        };
    Object.defineProperty(XM, "__esModule", {
        value: !0
    });
    XM.HttpsProxyAgent = void 0;
    var MaA = $bQ(LA("net")),
        EbQ = $bQ(LA("tls")),
        l88 = UbQ(LA("assert")),
        i88 = UbQ(st()),
        n88 = pb1(),
        a88 = LA("url"),
        o88 = FbQ(),
        IwA = (0, i88.default)("https-proxy-agent"),
        zbQ = (A) => {
            if (A.servername === void 0 && A.host && !MaA.isIP(A.host)) return {
                ...A,
                servername: A.host
            };
            return A
        };
    class cb1 extends n88.Agent {
        constructor(A, Q) {
            super(Q);
            this.options = {
                path: void 0
            }, this.proxy = typeof A === "string" ? new a88.URL(A) : A, this.proxyHeaders = Q?.headers ?? {}, IwA("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
            let B = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, ""),
                G = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
            this.connectOpts = {
                ALPNProtocols: ["http/1.1"],
                ...Q ? CbQ(Q, "headers") : null,
                host: B,
                port: G
            }
        }
        async connect(A, Q) {
            let {
                proxy: B
            } = this;
            if (!Q.host) throw TypeError('No "host" provided');
            let G;
            if (B.protocol === "https:") IwA("Creating `tls.Socket`: %o", this.connectOpts), G = EbQ.connect(zbQ(this.connectOpts));
            else IwA("Creating `net.Socket`: %o", this.connectOpts), G = MaA.connect(this.connectOpts);
            let Z = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : {
                    ...this.proxyHeaders
                },
                Y = MaA.isIPv6(Q.host) ? `[${Q.host}]` : Q.host,
                J = `CONNECT ${Y}:${Q.port} HTTP/1.1\r
`;
            if (B.username || B.password) {
                let V = `${decodeURIComponent(B.username)}:${decodeURIComponent(B.password)}`;
                Z["Proxy-Authorization"] = `Basic ${Buffer.from(V).toString("base64")}`
            }
            if (Z.Host = `${Y}:${Q.port}`, !Z["Proxy-Connection"]) Z["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
            for (let V of Object.keys(Z)) J += `${V}: ${Z[V]}\r
`;
            let X = (0, o88.parseProxyResponse)(G);
            G.write(`${J}\r
`);
            let {
                connect: I,
                buffered: W
            } = await X;
            if (A.emit("proxyConnect", I), this.emit("proxyConnect", I, A), I.statusCode === 200) {
                if (A.once("socket", r88), Q.secureEndpoint) return IwA("Upgrading socket connection to TLS"), EbQ.connect({
                    ...CbQ(zbQ(Q), "host", "path", "port"),
                    socket: G
                });
                return G
            }
            G.destroy();
            let K = new MaA.Socket({
                writable: !1
            });
            return K.readable = !0, A.once("socket", (V) => {
                IwA("Replaying proxy buffer for failed request"), (0, l88.default)(V.listenerCount("data") > 0), V.push(W), V.push(null)
            }), K
        }
    }
    cb1.protocols = ["http", "https"];
    XM.HttpsProxyAgent = cb1;

    function r88(A) {
        A.resume()
    }

    function CbQ(A, ...Q) {
        let B = {},
            G;
        for (G in A)
            if (!Q.includes(G)) B[G] = A[G];
        return B
    }
});
