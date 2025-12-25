var QO1 = U((rGQ) => {
    var {
        _nullishCoalesce: AO1
    } = CQ();
    Object.defineProperty(rGQ, "__esModule", {
        value: !0
    });
    var ZN4 = LA("http"),
        YN4 = LA("https"),
        JN4 = LA("stream"),
        oGQ = LA("url"),
        XN4 = LA("zlib"),
        aGQ = G6(),
        IN4 = CQ(),
        WN4 = nGQ(),
        KN4 = 32768;

    function VN4(A) {
        return new JN4.Readable({
            read() {
                this.push(A), this.push(null)
            }
        })
    }

    function HN4(A) {
        let Q;
        try {
            Q = new oGQ.URL(A.url)
        } catch (I) {
            return IN4.consoleSandbox(() => {
                console.warn("[@sentry/node]: Invalid dsn or tunnel option, will not send any events. The tunnel option must be a full URL when used.")
            }), aGQ.createTransport(A, () => Promise.resolve({}))
        }
        let B = Q.protocol === "https:",
            G = DN4(Q, A.proxy || (B ? process.env.https_proxy : void 0) || process.env.http_proxy),
            Z = B ? YN4 : ZN4,
            Y = A.keepAlive === void 0 ? !1 : A.keepAlive,
            J = G ? new WN4.HttpsProxyAgent(G) : new Z.Agent({
                keepAlive: Y,
                maxSockets: 30,
                timeout: 2000
            }),
            X = FN4(A, AO1(A.httpModule, () => Z), J);
        return aGQ.createTransport(A, X)
    }

    function DN4(A, Q) {
        let {
            no_proxy: B
        } = process.env;
        if (B && B.split(",").some((Z) => A.host.endsWith(Z) || A.hostname.endsWith(Z))) return;
        else return Q
    }

    function FN4(A, Q, B) {
        let {
            hostname: G,
            pathname: Z,
            port: Y,
            protocol: J,
            search: X
        } = new oGQ.URL(A.url);
        return function(W) {
            return new Promise((K, V) => {
                let H = VN4(W.body),
                    D = {
                        ...A.headers
                    };
                if (W.body.length > KN4) D["content-encoding"] = "gzip", H = H.pipe(XN4.createGzip());
                let F = Q.request({
                    method: "POST",
                    agent: B,
                    headers: D,
                    hostname: G,
                    path: `${Z}${X}`,
                    port: Y,
                    protocol: J,
                    ca: A.caCerts
                }, (E) => {
                    E.on("data", () => {}), E.on("end", () => {}), E.setEncoding("utf8");
                    let z = AO1(E.headers["retry-after"], () => null),
                        $ = AO1(E.headers["x-sentry-rate-limits"], () => null);
                    K({
                        statusCode: E.statusCode,
                        headers: {
                            "retry-after": z,
                            "x-sentry-rate-limits": Array.isArray($) ? $[0] : $
                        }
                    })
                });
                F.on("error", V), H.pipe(F)
            })
        }
    }
    rGQ.makeNodeTransport = HN4
});
