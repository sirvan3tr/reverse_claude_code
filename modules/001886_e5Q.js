var e5Q = U((t5Q) => {
    var {
        _optionalChain: kL1
    } = CQ();
    Object.defineProperty(t5Q, "__esModule", {
        value: !0
    });
    var RE = CQ(),
        HpA = zU(),
        uC4 = pc();
    class DpA {
        static __initStatic() {
            this.id = "Apollo"
        }
        constructor(A = {
            useNestjs: !1
        }) {
            this.name = DpA.id, this._useNest = !!A.useNestjs
        }
        loadDependency() {
            if (this._useNest) this._module = this._module || RE.loadModule("@nestjs/graphql");
            else this._module = this._module || RE.loadModule("apollo-server-core");
            return this._module
        }
        setupOnce(A, Q) {
            if (uC4.shouldDisableAutoInstrumentation(Q)) {
                HpA.DEBUG_BUILD && RE.logger.log("Apollo Integration is skipped because of instrumenter configuration.");
                return
            }
            if (this._useNest) {
                let B = this.loadDependency();
                if (!B) {
                    HpA.DEBUG_BUILD && RE.logger.error("Apollo-NestJS Integration was unable to require @nestjs/graphql package.");
                    return
                }
                RE.fill(B.GraphQLFactory.prototype, "mergeWithSchema", function(G) {
                    return function(...Z) {
                        return RE.fill(this.resolversExplorerService, "explore", function(Y) {
                            return function() {
                                let J = RE.arrayify(Y.call(this));
                                return s5Q(J, Q)
                            }
                        }), G.call(this, ...Z)
                    }
                })
            } else {
                let B = this.loadDependency();
                if (!B) {
                    HpA.DEBUG_BUILD && RE.logger.error("Apollo Integration was unable to require apollo-server-core package.");
                    return
                }
                RE.fill(B.ApolloServerBase.prototype, "constructSchema", function(G) {
                    return function() {
                        if (!this.config.resolvers) {
                            if (HpA.DEBUG_BUILD) {
                                if (this.config.schema) RE.logger.warn("Apollo integration is not able to trace `ApolloServer` instances constructed via `schema` property.If you are using NestJS with Apollo, please use `Sentry.Integrations.Apollo({ useNestjs: true })` instead."), RE.logger.warn();
                                else if (this.config.modules) RE.logger.warn("Apollo integration is not able to trace `ApolloServer` instances constructed via `modules` property.");
                                RE.logger.error("Skipping tracing as no resolvers found on the `ApolloServer` instance.")
                            }
                            return G.call(this)
                        }
                        let Z = RE.arrayify(this.config.resolvers);
                        return this.config.resolvers = s5Q(Z, Q), G.call(this)
                    }
                })
            }
        }
    }
    DpA.__initStatic();

    function s5Q(A, Q) {
        return A.map((B) => {
            return Object.keys(B).forEach((G) => {
                Object.keys(B[G]).forEach((Z) => {
                    if (typeof B[G][Z] !== "function") return;
                    mC4(B, G, Z, Q)
                })
            }), B
        })
    }

    function mC4(A, Q, B, G) {
        RE.fill(A[Q], B, function(Z) {
            return function(...Y) {
                let X = G().getScope().getSpan(),
                    I = kL1([X, "optionalAccess", (K) => K.startChild, "call", (K) => K({
                        description: `${Q}.${B}`,
                        op: "graphql.resolve",
                        origin: "auto.graphql.apollo"
                    })]),
                    W = Z.call(this, ...Y);
                if (RE.isThenable(W)) return W.then((K) => {
                    return kL1([I, "optionalAccess", (V) => V.end, "call", (V) => V()]), K
                });
                return kL1([I, "optionalAccess", (K) => K.end, "call", (K) => K()]), W
            }
        })
    }
    t5Q.Apollo = DpA
});
