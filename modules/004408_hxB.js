var hxB = U((YR) => {
    var N$3 = YR && YR.__createBinding || (Object.create ? function(A, Q, B, G) {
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
        L$3 = YR && YR.__setModuleDefault || (Object.create ? function(A, Q) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: Q
            })
        } : function(A, Q) {
            A.default = Q
        }),
        fxB = YR && YR.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var Q = {};
            if (A != null) {
                for (var B in A)
                    if (B !== "default" && Object.prototype.hasOwnProperty.call(A, B)) N$3(Q, A, B)
            }
            return L$3(Q, A), Q
        },
        O$3 = YR && YR.__importDefault || function(A) {
            return A && A.__esModule ? A : {
                default: A
            }
        };
    Object.defineProperty(YR, "__esModule", {
        value: !0
    });
    YR.HttpProxyAgent = void 0;
    var M$3 = fxB(LA("net")),
        R$3 = fxB(LA("tls")),
        _$3 = O$3(st()),
        j$3 = LA("events"),
        T$3 = pb1(),
        bxB = LA("url"),
        DXA = (0, _$3.default)("http-proxy-agent");
    class Ye1 extends T$3.Agent {
        constructor(A, Q) {
            super(Q);
            this.proxy = typeof A === "string" ? new bxB.URL(A) : A, this.proxyHeaders = Q?.headers ?? {}, DXA("Creating new HttpProxyAgent instance: %o", this.proxy.href);
            let B = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, ""),
                G = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
            this.connectOpts = {
                ...Q ? P$3(Q, "headers") : null,
                host: B,
                port: G
            }
        }
        addRequest(A, Q) {
            A._header = null, this.setRequestProps(A, Q), super.addRequest(A, Q)
        }
        setRequestProps(A, Q) {
            let {
                proxy: B
            } = this, G = Q.secureEndpoint ? "https:" : "http:", Z = A.getHeader("host") || "localhost", Y = `${G}//${Z}`, J = new bxB.URL(A.path, Y);
            if (Q.port !== 80) J.port = String(Q.port);
            A.path = String(J);
            let X = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : {
                ...this.proxyHeaders
            };
            if (B.username || B.password) {
                let I = `${decodeURIComponent(B.username)}:${decodeURIComponent(B.password)}`;
                X["Proxy-Authorization"] = `Basic ${Buffer.from(I).toString("base64")}`
            }
            if (!X["Proxy-Connection"]) X["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
            for (let I of Object.keys(X)) {
                let W = X[I];
                if (W) A.setHeader(I, W)
            }
        }
        async connect(A, Q) {
            if (A._header = null, !A.path.includes("://")) this.setRequestProps(A, Q);
            let B, G;
            if (DXA("Regenerating stored HTTP header string for request"), A._implicitHeader(), A.outputData && A.outputData.length > 0) DXA("Patching connection write() output buffer with updated header"), B = A.outputData[0].data, G = B.indexOf(`\r
\r
`) + 4, A.outputData[0].data = A._header + B.substring(G), DXA("Output buffer: %o", A.outputData[0].data);
            let Z;
            if (this.proxy.protocol === "https:") DXA("Creating `tls.Socket`: %o", this.connectOpts), Z = R$3.connect(this.connectOpts);
            else DXA("Creating `net.Socket`: %o", this.connectOpts), Z = M$3.connect(this.connectOpts);
            return await (0, j$3.once)(Z, "connect"), Z
        }
    }
    Ye1.protocols = ["http", "https"];
    YR.HttpProxyAgent = Ye1;

    function P$3(A, ...Q) {
        let B = {},
            G;
        for (G in A)
            if (!Q.includes(G)) B[G] = A[G];
        return B
    }
});

