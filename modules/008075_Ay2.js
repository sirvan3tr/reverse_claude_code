var Ay2 = U((avZ, ex2) => {
    var Rh5 = LA("http"),
        _h5 = LA("https"),
        {
            ono: BX1
        } = Ur(),
        GX1 = G_(),
        {
            ResolverError: sx2
        } = YS();
    ex2.exports = {
        order: 200,
        headers: null,
        timeout: 5000,
        redirects: 5,
        withCredentials: !1,
        canRead(A) {
            return GX1.isHttp(A.url)
        },
        read(A) {
            let Q = GX1.parse(A.url);
            return tx2(Q, this)
        }
    };

    function tx2(A, Q, B) {
        return new Promise((G, Z) => {
            A = GX1.parse(A), B = B || [], B.push(A.href), jh5(A, Q).then((Y) => {
                if (Y.statusCode >= 400) throw BX1({
                    status: Y.statusCode
                }, `HTTP ERROR ${Y.statusCode}`);
                else if (Y.statusCode >= 300)
                    if (B.length > Q.redirects) Z(new sx2(BX1({
                        status: Y.statusCode
                    }, `Error downloading ${B[0]}. 
Too many redirects: 
  ${B.join(` 
  `)}`)));
                    else if (!Y.headers.location) throw BX1({
                    status: Y.statusCode
                }, `HTTP ${Y.statusCode} redirect with no location header`);
                else {
                    let J = GX1.resolve(A, Y.headers.location);
                    tx2(J, Q, B).then(G, Z)
                } else G(Y.body || Buffer.alloc(0))
            }).catch((Y) => {
                Z(new sx2(BX1(Y, `Error downloading ${A.href}`), A.href))
            })
        })
    }

    function jh5(A, Q) {
        return new Promise((B, G) => {
            let Y = (A.protocol === "https:" ? _h5 : Rh5).get({
                hostname: A.hostname,
                port: A.port,
                path: A.path,
                auth: A.auth,
                protocol: A.protocol,
                headers: Q.headers || {},
                withCredentials: Q.withCredentials
            });
            if (typeof Y.setTimeout === "function") Y.setTimeout(Q.timeout);
            Y.on("timeout", () => {
                Y.abort()
            }), Y.on("error", G), Y.once("response", (J) => {
                J.body = Buffer.alloc(0), J.on("data", (X) => {
                    J.body = Buffer.concat([J.body, Buffer.from(X)])
                }), J.on("error", G), J.on("end", () => {
                    B(J)
                })
            })
        })
    }
});
