var r5Q = U((o5Q) => {
    var {
        _optionalChain: S5A
    } = CQ();
    Object.defineProperty(o5Q, "__esModule", {
        value: !0
    });
    var _CA = CQ(),
        a5Q = zU(),
        hC4 = pc();
    class VpA {
        static __initStatic() {
            this.id = "GraphQL"
        }
        constructor() {
            this.name = VpA.id
        }
        loadDependency() {
            return this._module = this._module || _CA.loadModule("graphql/execution/execute.js")
        }
        setupOnce(A, Q) {
            if (hC4.shouldDisableAutoInstrumentation(Q)) {
                a5Q.DEBUG_BUILD && _CA.logger.log("GraphQL Integration is skipped because of instrumenter configuration.");
                return
            }
            let B = this.loadDependency();
            if (!B) {
                a5Q.DEBUG_BUILD && _CA.logger.error("GraphQL Integration was unable to require graphql/execution package.");
                return
            }
            _CA.fill(B, "execute", function(G) {
                return function(...Z) {
                    let Y = Q().getScope(),
                        J = Y.getSpan(),
                        X = S5A([J, "optionalAccess", (W) => W.startChild, "call", (W) => W({
                            description: "execute",
                            op: "graphql.execute",
                            origin: "auto.graphql.graphql"
                        })]);
                    S5A([Y, "optionalAccess", (W) => W.setSpan, "call", (W) => W(X)]);
                    let I = G.call(this, ...Z);
                    if (_CA.isThenable(I)) return I.then((W) => {
                        return S5A([X, "optionalAccess", (K) => K.end, "call", (K) => K()]), S5A([Y, "optionalAccess", (K) => K.setSpan, "call", (K) => K(J)]), W
                    });
                    return S5A([X, "optionalAccess", (W) => W.end, "call", (W) => W()]), S5A([Y, "optionalAccess", (W) => W.setSpan, "call", (W) => W(J)]), I
                }
            })
        }
    }
    VpA.__initStatic();
    o5Q.GraphQL = VpA
});
