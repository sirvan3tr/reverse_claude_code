var m5Q = U((u5Q) => {
    var {
        _optionalChain: RC4
    } = CQ();
    Object.defineProperty(u5Q, "__esModule", {
        value: !0
    });
    var MCA = CQ(),
        yL1 = zU(),
        _C4 = pc();
    class IpA {
        static __initStatic() {
            this.id = "Mysql"
        }
        constructor() {
            this.name = IpA.id
        }
        loadDependency() {
            return this._module = this._module || MCA.loadModule("mysql/lib/Connection.js")
        }
        setupOnce(A, Q) {
            if (_C4.shouldDisableAutoInstrumentation(Q)) {
                yL1.DEBUG_BUILD && MCA.logger.log("Mysql Integration is skipped because of instrumenter configuration.");
                return
            }
            let B = this.loadDependency();
            if (!B) {
                yL1.DEBUG_BUILD && MCA.logger.error("Mysql Integration was unable to require `mysql` package.");
                return
            }
            let G = void 0;
            try {
                B.prototype.connect = new Proxy(B.prototype.connect, {
                    apply(J, X, I) {
                        if (!G) G = X.config;
                        return J.apply(X, I)
                    }
                })
            } catch (J) {
                yL1.DEBUG_BUILD && MCA.logger.error("Mysql Integration was unable to instrument `mysql` config.")
            }

            function Z() {
                if (!G) return {};
                return {
                    "server.address": G.host,
                    "server.port": G.port,
                    "db.user": G.user
                }
            }

            function Y(J) {
                if (!J) return;
                let X = Z();
                Object.keys(X).forEach((I) => {
                    J.setAttribute(I, X[I])
                }), J.end()
            }
            MCA.fill(B, "createQuery", function(J) {
                return function(X, I, W) {
                    let V = Q().getScope().getSpan(),
                        H = RC4([V, "optionalAccess", (F) => F.startChild, "call", (F) => F({
                            description: typeof X === "string" ? X : X.sql,
                            op: "db",
                            origin: "auto.db.mysql",
                            data: {
                                "db.system": "mysql"
                            }
                        })]);
                    if (typeof W === "function") return J.call(this, X, I, function(F, E, z) {
                        Y(H), W(F, E, z)
                    });
                    if (typeof I === "function") return J.call(this, X, function(F, E, z) {
                        Y(H), I(F, E, z)
                    });
                    let D = J.call(this, X, I);
                    return D.on("end", () => {
                        Y(H)
                    }), D
                }
            })
        }
    }
    IpA.__initStatic();
    u5Q.Mysql = IpA
});
