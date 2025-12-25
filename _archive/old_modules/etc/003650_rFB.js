function rFB(A) {
    let Q = oFB.createServer();
    return Q.setRulesetValidator(async (B) => {
        try {
            let {
                destAddress: G,
                destPort: Z
            } = B;
            if (FB(`Connection request to ${G}:${Z}`), !await A.filter(Z, G)) return FB(`Connection blocked to ${G}:${Z}`, {
                level: "error"
            }), !1;
            return FB(`Connection allowed to ${G}:${Z}`), !0
        } catch (G) {
            return FB(`Error validating connection: ${G}`, {
                level: "error"
            }), !1
        }
    }), {
        server: Q,
        getPort() {
            try {
                let B = Q?.server;
                if (B && typeof B?.address === "function") {
                    let G = B.address();
                    if (G && typeof G === "object" && "port" in G) return G.port
                }
            } catch (B) {
                FB(`Error getting port: ${B}`, {
                    level: "error"
                })
            }
            return
        },
        listen(B, G) {
            return new Promise((Z, Y) => {
                let J = () => {
                    let X = this.getPort();
                    if (X) FB(`SOCKS proxy listening on ${G}:${X}`), Z(X);
                    else Y(Error("Failed to get SOCKS proxy server port"))
                };
                Q.listen(B, G, J)
            })
        },
        async close() {
            return new Promise((B, G) => {
                Q.close((Z) => {
                    if (Z) {
                        let Y = Z.message?.toLowerCase() || "";
                        if (!(Y.includes("not running") || Y.includes("already closed") || Y.includes("not listening"))) {
                            G(Z);
                            return
                        }
                    }
                    B()
                })
            })
        },
        unref() {
            try {
                let B = Q?.server;
                if (B && typeof B?.unref === "function") B.unref()
            } catch (B) {
                FB(`Error calling unref: ${B}`, {
                    level: "error"
                })
            }
        }
    }
}
