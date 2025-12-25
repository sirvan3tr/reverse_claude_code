function uFB(A) {
    let Q = p23();
    return Q.on("connect", async (B, G) => {
        G.on("error", (Z) => {
            FB(`Client socket error: ${Z.message}`, {
                level: "error"
            })
        });
        try {
            let [Z, Y] = B.url.split(":"), J = Y === void 0 ? void 0 : parseInt(Y, 10);
            if (!Z || !J) {
                FB(`Invalid CONNECT request: ${B.url}`, {
                    level: "error"
                }), G.end(`HTTP/1.1 400 Bad Request\r
\r
`);
                return
            }
            if (!await A.filter(J, Z, G)) {
                FB(`Connection blocked to ${Z}:${J}`, {
                    level: "error"
                }), G.end(`HTTP/1.1 403 Forbidden\r
Content-Type: text/plain\r
X-Proxy-Error: blocked-by-allowlist\r
\r
Connection blocked by network allowlist`);
                return
            }
            let I = i23(J, Z, () => {
                G.write(`HTTP/1.1 200 Connection Established\r
\r
`), I.pipe(G), G.pipe(I)
            });
            I.on("error", (W) => {
                FB(`CONNECT tunnel failed: ${W.message}`, {
                    level: "error"
                }), G.end(`HTTP/1.1 502 Bad Gateway\r
\r
`)
            }), G.on("error", (W) => {
                FB(`Client socket error: ${W.message}`, {
                    level: "error"
                }), I.destroy()
            }), G.on("end", () => I.end()), I.on("end", () => G.end())
        } catch (Z) {
            FB(`Error handling CONNECT: ${Z}`, {
                level: "error"
            }), G.end(`HTTP/1.1 500 Internal Server Error\r
\r
`)
        }
    }), Q.on("request", async (B, G) => {
        try {
            let Z = new n23(B.url),
                Y = Z.hostname,
                J = Z.port ? parseInt(Z.port, 10) : Z.protocol === "https:" ? 443 : 80;
            if (!await A.filter(J, Y, B.socket)) {
                FB(`HTTP request blocked to ${Y}:${J}`, {
                    level: "error"
                }), G.writeHead(403, {
                    "Content-Type": "text/plain",
                    "X-Proxy-Error": "blocked-by-allowlist"
                }), G.end("Connection blocked by network allowlist");
                return
            }
            let W = (Z.protocol === "https:" ? l23 : c23)({
                hostname: Y,
                port: J,
                path: Z.pathname + Z.search,
                method: B.method,
                headers: {
                    ...B.headers,
                    host: Z.host
                }
            }, (K) => {
                G.writeHead(K.statusCode, K.headers), K.pipe(G)
            });
            W.on("error", (K) => {
                if (FB(`Proxy request failed: ${K.message}`, {
                        level: "error"
                    }), !G.headersSent) G.writeHead(502, {
                    "Content-Type": "text/plain"
                }), G.end("Bad Gateway")
            }), B.pipe(W)
        } catch (Z) {
            FB(`Error handling HTTP request: ${Z}`, {
                level: "error"
            }), G.writeHead(500, {
                "Content-Type": "text/plain"
            }), G.end("Internal Server Error")
        }
    }), Q
}
