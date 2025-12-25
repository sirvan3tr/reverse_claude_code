var RkB = (A, Q, B, G, Z, Y) => {
        let J = new URL(A),
            X = new URL(Q),
            I = G?.headers || {},
            W = {
                host: X.hostname,
                port: X.port,
                method: "CONNECT",
                path: J.hostname,
                headers: I
            };
        if (Z && Object.keys(Z).length) W.agent = new B10.Agent(Z);
        let K = "";
        if (B === AJ.POST) {
            let H = G?.body || "";
            K = `Content-Type: application/x-www-form-urlencoded\r
Content-Length: ${H.length}\r
\r
${H}`
        } else if (Y) W.timeout = Y;
        let V = `${B.toUpperCase()} ${J.href} HTTP/1.1\r
Host: ${J.host}\r
Connection: close\r
` + K + `\r
`;
        return new Promise((H, D) => {
            let F = B10.request(W);
            if (Y) F.on("timeout", () => {
                F.destroy(), D(Error("Request time out"))
            });
            F.end(), F.on("connect", (E, z) => {
                let $ = E?.statusCode || A21.SERVER_ERROR;
                if ($ < A21.SUCCESS_RANGE_START || $ > A21.SUCCESS_RANGE_END) F.destroy(), z.destroy(), D(Error(`Error connecting to proxy. Http status code: ${E.statusCode}. Http status message: ${E?.statusMessage||"Unknown"}`));
                z.write(V);
                let L = [];
                z.on("data", (N) => {
                    L.push(N)
                }), z.on("end", () => {
                    let M = Buffer.concat([...L]).toString().split(`\r
`),
                        R = parseInt(M[0].split(" ")[1]),
                        j = M[0].split(" ").slice(2).join(" "),
                        P = M[M.length - 1],
                        b = M.slice(1, M.length - 2),
                        S = new Map;
                    b.forEach((c) => {
                        let v = c.split(new RegExp(/:\s(.*)/s)),
                            d = v[0],
                            e = v[1];
                        try {
                            let QA = JSON.parse(e);
                            if (QA && typeof QA === "object") e = QA
                        } catch (QA) {}
                        S.set(d, e)
                    });
                    let g = Object.fromEntries(S),
                        s = _RA.getNetworkResponse(g, jkB(R, j, g, P), R);
                    if ((R < R6.SUCCESS_RANGE_START || R > R6.SUCCESS_RANGE_END) && s.body.error !== iC.AUTHORIZATION_PENDING) F.destroy();
                    H(s)
                }), z.on("error", (N) => {
                    F.destroy(), z.destroy(), D(Error(N.toString()))
                })
            }), F.on("error", (E) => {
                F.destroy(), D(Error(E.toString()))
            })
        })
    },
    _kB = (A, Q, B, G, Z) => {
        let Y = Q === AJ.POST,
            J = B?.body || "",
            X = new URL(A),
            I = B?.headers || {},
            W = {
                method: Q,
                headers: I,
                ..._RA.urlToHttpOptions(X)
            };
        if (G && Object.keys(G).length) W.agent = new MkB.Agent(G);
        if (Y) W.headers = {
            ...W.headers,
            "Content-Length": J.length
        };
        else if (Z) W.timeout = Z;
        return new Promise((K, V) => {
            let H;
            if (W.protocol === "http:") H = B10.request(W);
            else H = MkB.request(W);
            if (Y) H.write(J);
            if (Z) H.on("timeout", () => {
                H.destroy(), V(Error("Request time out"))
            });
            H.end(), H.on("response", (D) => {
                let {
                    headers: F,
                    statusCode: E,
                    statusMessage: z
                } = D, $ = [];
                D.on("data", (L) => {
                    $.push(L)
                }), D.on("end", () => {
                    let L = Buffer.concat([...$]).toString(),
                        N = F,
                        M = _RA.getNetworkResponse(N, jkB(E, z, N, L), E);
                    if ((E < R6.SUCCESS_RANGE_START || E > R6.SUCCESS_RANGE_END) && M.body.error !== iC.AUTHORIZATION_PENDING) H.destroy();
                    K(M)
                })
            }), H.on("error", (D) => {
                H.destroy(), V(Error(D.toString()))
            })
        })
    },
    jkB = (A, Q, B, G) => {
        let Z;
        try {
            Z = JSON.parse(G)
        } catch (Y) {
            let J, X;
            if (A >= R6.CLIENT_ERROR_RANGE_START && A <= R6.CLIENT_ERROR_RANGE_END) J = "client_error", X = "A client";
            else if (A >= R6.SERVER_ERROR_RANGE_START && A <= R6.SERVER_ERROR_RANGE_END) J = "server_error", X = "A server";
            else J = "unknown_error", X = "An unknown";
            Z = {
                error: J,
                error_description: `${X} error occured.
Http status code: ${A}
Http status message: ${Q||"Unknown"}
Headers: ${JSON.stringify(B)}`
            }
        }
        return Z
    };
