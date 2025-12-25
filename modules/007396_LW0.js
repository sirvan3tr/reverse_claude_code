var LW0 = U((N$2) => {
    Object.defineProperty(N$2, "__esModule", {
        value: !0
    });
    N$2.parseCIDR = w$2;
    N$2.mapProxyName = rN5;
    N$2.getProxiedConnection = sN5;
    var VxA = eZ(),
        PVA = E3(),
        U$2 = LA("net"),
        mN5 = LA("http"),
        dN5 = eZ(),
        $$2 = lw(),
        HxA = L$(),
        pN5 = LA("url"),
        cN5 = NW0(),
        lN5 = "proxy";

    function SVA(A) {
        dN5.trace(PVA.LogVerbosity.DEBUG, lN5, A)
    }

    function iN5() {
        let A = "",
            Q = "";
        if (process.env.grpc_proxy) Q = "grpc_proxy", A = process.env.grpc_proxy;
        else if (process.env.https_proxy) Q = "https_proxy", A = process.env.https_proxy;
        else if (process.env.http_proxy) Q = "http_proxy", A = process.env.http_proxy;
        else return {};
        let B;
        try {
            B = new pN5.URL(A)
        } catch (X) {
            return (0, VxA.log)(PVA.LogVerbosity.ERROR, `cannot parse value of "${Q}" env var`), {}
        }
        if (B.protocol !== "http:") return (0, VxA.log)(PVA.LogVerbosity.ERROR, `"${B.protocol}" scheme not supported in proxy URI`), {};
        let G = null;
        if (B.username)
            if (B.password)(0, VxA.log)(PVA.LogVerbosity.INFO, "userinfo found in proxy URI"), G = decodeURIComponent(`${B.username}:${B.password}`);
            else G = B.username;
        let {
            hostname: Z,
            port: Y
        } = B;
        if (Y === "") Y = "80";
        let J = {
            address: `${Z}:${Y}`
        };
        if (G) J.creds = G;
        return SVA("Proxy server " + J.address + " set by environment variable " + Q), J
    }

    function nN5() {
        let A = process.env.no_grpc_proxy,
            Q = "no_grpc_proxy";
        if (!A) A = process.env.no_proxy, Q = "no_proxy";
        if (A) return SVA("No proxy server list set by environment variable " + Q), A.split(",");
        else return []
    }

    function w$2(A) {
        let Q = A.split("/");
        if (Q.length !== 2) return null;
        let B = parseInt(Q[1], 10);
        if (!(0, U$2.isIPv4)(Q[0]) || Number.isNaN(B) || B < 0 || B > 32) return null;
        return {
            ip: q$2(Q[0]),
            prefixLength: B
        }
    }

    function q$2(A) {
        return A.split(".").reduce((Q, B) => (Q << 8) + parseInt(B, 10), 0)
    }

    function aN5(A, Q) {
        let B = A.ip,
            G = -1 << 32 - A.prefixLength;
        return (q$2(Q) & G) === (B & G)
    }

    function oN5(A) {
        for (let Q of nN5()) {
            let B = w$2(Q);
            if ((0, U$2.isIPv4)(A) && B && aN5(B, A)) return !0;
            else if (A.endsWith(Q)) return !0
        }
        return !1
    }

    function rN5(A, Q) {
        var B;
        let G = {
            target: A,
            extraOptions: {}
        };
        if (((B = Q["grpc.enable_http_proxy"]) !== null && B !== void 0 ? B : 1) === 0) return G;
        if (A.scheme === "unix") return G;
        let Z = iN5();
        if (!Z.address) return G;
        let Y = (0, HxA.splitHostPort)(A.path);
        if (!Y) return G;
        let J = Y.host;
        if (oN5(J)) return SVA("Not using proxy for target in no_proxy list: " + (0, HxA.uriToString)(A)), G;
        let X = {
            "grpc.http_connect_target": (0, HxA.uriToString)(A)
        };
        if (Z.creds) X["grpc.http_connect_creds"] = Z.creds;
        return {
            target: {
                scheme: "dns",
                path: Z.address
            },
            extraOptions: X
        }
    }

    function sN5(A, Q) {
        var B;
        if (!("grpc.http_connect_target" in Q)) return Promise.resolve(null);
        let G = Q["grpc.http_connect_target"],
            Z = (0, HxA.parseUri)(G);
        if (Z === null) return Promise.resolve(null);
        let Y = (0, HxA.splitHostPort)(Z.path);
        if (Y === null) return Promise.resolve(null);
        let J = `${Y.host}:${(B=Y.port)!==null&&B!==void 0?B:cN5.DEFAULT_PORT}`,
            X = {
                method: "CONNECT",
                path: J
            },
            I = {
                Host: J
            };
        if ((0, $$2.isTcpSubchannelAddress)(A)) X.host = A.host, X.port = A.port;
        else X.socketPath = A.path;
        if ("grpc.http_connect_creds" in Q) I["Proxy-Authorization"] = "Basic " + Buffer.from(Q["grpc.http_connect_creds"]).toString("base64");
        X.headers = I;
        let W = (0, $$2.subchannelAddressToString)(A);
        return SVA("Using proxy " + W + " to connect to " + X.path), new Promise((K, V) => {
            let H = mN5.request(X);
            H.once("connect", (D, F, E) => {
                if (H.removeAllListeners(), F.removeAllListeners(), D.statusCode === 200) {
                    if (SVA("Successfully connected to " + X.path + " through proxy " + W), E.length > 0) F.unshift(E);
                    SVA("Successfully established a plaintext connection to " + X.path + " through proxy " + W), K(F)
                } else(0, VxA.log)(PVA.LogVerbosity.ERROR, "Failed to connect to " + X.path + " through proxy " + W + " with status " + D.statusCode), V()
            }), H.once("error", (D) => {
                H.removeAllListeners(), (0, VxA.log)(PVA.LogVerbosity.ERROR, "Failed to connect to proxy " + W + " with error " + D.message), V()
            }), H.end()
        })
    }
});
