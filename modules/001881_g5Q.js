var g5Q = U((h5Q) => {
    var {
        _optionalChain: T5A
    } = CQ();
    Object.defineProperty(h5Q, "__esModule", {
        value: !0
    });
    var P5A = CQ(),
        xL1 = zU(),
        OC4 = pc();
    class XpA {
        static __initStatic() {
            this.id = "Postgres"
        }
        constructor(A = {}) {
            this.name = XpA.id, this._usePgNative = !!A.usePgNative, this._module = A.module
        }
        loadDependency() {
            return this._module = this._module || P5A.loadModule("pg")
        }
        setupOnce(A, Q) {
            if (OC4.shouldDisableAutoInstrumentation(Q)) {
                xL1.DEBUG_BUILD && P5A.logger.log("Postgres Integration is skipped because of instrumenter configuration.");
                return
            }
            let B = this.loadDependency();
            if (!B) {
                xL1.DEBUG_BUILD && P5A.logger.error("Postgres Integration was unable to require `pg` package.");
                return
            }
            let G = this._usePgNative ? T5A([B, "access", (Z) => Z.native, "optionalAccess", (Z) => Z.Client]) : B.Client;
            if (!G) {
                xL1.DEBUG_BUILD && P5A.logger.error("Postgres Integration was unable to access 'pg-native' bindings.");
                return
            }
            P5A.fill(G.prototype, "query", function(Z) {
                return function(Y, J, X) {
                    let W = Q().getScope().getSpan(),
                        K = {
                            "db.system": "postgresql"
                        };
                    try {
                        if (this.database) K["db.name"] = this.database;
                        if (this.host) K["server.address"] = this.host;
                        if (this.port) K["server.port"] = this.port;
                        if (this.user) K["db.user"] = this.user
                    } catch (D) {}
                    let V = T5A([W, "optionalAccess", (D) => D.startChild, "call", (D) => D({
                        description: typeof Y === "string" ? Y : Y.text,
                        op: "db",
                        origin: "auto.db.postgres",
                        data: K
                    })]);
                    if (typeof X === "function") return Z.call(this, Y, J, function(D, F) {
                        T5A([V, "optionalAccess", (E) => E.end, "call", (E) => E()]), X(D, F)
                    });
                    if (typeof J === "function") return Z.call(this, Y, function(D, F) {
                        T5A([V, "optionalAccess", (E) => E.end, "call", (E) => E()]), J(D, F)
                    });
                    let H = typeof J < "u" ? Z.call(this, Y, J) : Z.call(this, Y);
                    if (P5A.isThenable(H)) return H.then((D) => {
                        return T5A([V, "optionalAccess", (F) => F.end, "call", (F) => F()]), D
                    });
                    return T5A([V, "optionalAccess", (D) => D.end, "call", (D) => D()]), H
                }
            })
        }
    }
    XpA.__initStatic();
    h5Q.Postgres = XpA
});
