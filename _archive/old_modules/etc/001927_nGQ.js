var nGQ = U((iGQ) => {
    var {
        _nullishCoalesce: rq4,
        _optionalChain: sq4
    } = CQ();
    Object.defineProperty(iGQ, "__esModule", {
        value: !0
    });
    var hCA = LA("net"),
        cGQ = LA("tls"),
        tq4 = LA("url"),
        eq4 = CQ(),
        AN4 = mGQ(),
        QN4 = pGQ();

    function gCA(...A) {
        eq4.logger.log("[https-proxy-agent]", ...A)
    }
    class eL1 extends AN4.Agent {
        static __initStatic() {
            this.protocols = ["http", "https"]
        }
        constructor(A, Q) {
            super(Q);
            this.options = {}, this.proxy = typeof A === "string" ? new tq4.URL(A) : A, this.proxyHeaders = rq4(sq4([Q, "optionalAccess", (Z) => Z.headers]), () => ({})), gCA("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
            let B = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, ""),
                G = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
            this.connectOpts = {
                ALPNProtocols: ["http/1.1"],
                ...Q ? lGQ(Q, "headers") : null,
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
            if (B.protocol === "https:") {
                gCA("Creating `tls.Socket`: %o", this.connectOpts);
                let V = this.connectOpts.servername || this.connectOpts.host;
                G = cGQ.connect({
                    ...this.connectOpts,
                    servername: V && hCA.isIP(V) ? void 0 : V
                })
            } else gCA("Creating `net.Socket`: %o", this.connectOpts), G = hCA.connect(this.connectOpts);
            let Z = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : {
                    ...this.proxyHeaders
                },
                Y = hCA.isIPv6(Q.host) ? `[${Q.host}]` : Q.host,
                J = `CONNECT ${Y}:${Q.port} HTTP/1.1\r
`;
            if (B.username || B.password) {
                let V = `${decodeURIComponent(B.username)}:${decodeURIComponent(B.password)}`;
                Z["Proxy-Authorization"] = `Basic ${Buffer.from(V).toString("base64")}`
            }
            if (Z.Host = `${Y}:${Q.port}`, !Z["Proxy-Connection"]) Z["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
            for (let V of Object.keys(Z)) J += `${V}: ${Z[V]}\r
`;
            let X = QN4.parseProxyResponse(G);
            G.write(`${J}\r
`);
            let {
                connect: I,
                buffered: W
            } = await X;
            if (A.emit("proxyConnect", I), this.emit("proxyConnect", I, A), I.statusCode === 200) {
                if (A.once("socket", BN4), Q.secureEndpoint) {
                    gCA("Upgrading socket connection to TLS");
                    let V = Q.servername || Q.host;
                    return cGQ.connect({
                        ...lGQ(Q, "host", "path", "port"),
                        socket: G,
                        servername: hCA.isIP(V) ? void 0 : V
                    })
                }
                return G
            }
            G.destroy();
            let K = new hCA.Socket({
                writable: !1
            });
            return K.readable = !0, A.once("socket", (V) => {
                gCA("Replaying proxy buffer for failed request"), V.push(W), V.push(null)
            }), K
        }
    }
    eL1.__initStatic();

    function BN4(A) {
        A.resume()
    }

    function lGQ(A, ...Q) {
        let B = {},
            G;
        for (G in A)
            if (!Q.includes(G)) B[G] = A[G];
        return B
    }
    iGQ.HttpsProxyAgent = eL1
});
