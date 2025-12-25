var f5Q = U((b5Q) => {
    var {
        _optionalChain: Ej
    } = CQ();
    Object.defineProperty(b5Q, "__esModule", {
        value: !0
    });
    var SL1 = G6(),
        CU = CQ(),
        YpA = zU(),
        DC4 = pc();
    class JpA {
        static __initStatic() {
            this.id = "Express"
        }
        constructor(A = {}) {
            this.name = JpA.id, this._router = A.router || A.app, this._methods = (Array.isArray(A.methods) ? A.methods : []).concat("use")
        }
        setupOnce(A, Q) {
            if (!this._router) {
                YpA.DEBUG_BUILD && CU.logger.error("ExpressIntegration is missing an Express instance");
                return
            }
            if (DC4.shouldDisableAutoInstrumentation(Q)) {
                YpA.DEBUG_BUILD && CU.logger.log("Express Integration is skipped because of instrumenter configuration.");
                return
            }
            zC4(this._router, this._methods), CC4(this._router)
        }
    }
    JpA.__initStatic();

    function y5Q(A, Q) {
        let B = A.length;
        switch (B) {
            case 2:
                return function(G, Z) {
                    let Y = Z.__sentry_transaction;
                    if (Y) {
                        let J = Y.startChild({
                            description: A.name,
                            op: `middleware.express.${Q}`,
                            origin: "auto.middleware.express"
                        });
                        Z.once("finish", () => {
                            J.end()
                        })
                    }
                    return A.call(this, G, Z)
                };
            case 3:
                return function(G, Z, Y) {
                    let J = Z.__sentry_transaction,
                        X = Ej([J, "optionalAccess", (I) => I.startChild, "call", (I) => I({
                            description: A.name,
                            op: `middleware.express.${Q}`,
                            origin: "auto.middleware.express"
                        })]);
                    A.call(this, G, Z, function(...I) {
                        Ej([X, "optionalAccess", (W) => W.end, "call", (W) => W()]), Y.call(this, ...I)
                    })
                };
            case 4:
                return function(G, Z, Y, J) {
                    let X = Y.__sentry_transaction,
                        I = Ej([X, "optionalAccess", (W) => W.startChild, "call", (W) => W({
                            description: A.name,
                            op: `middleware.express.${Q}`,
                            origin: "auto.middleware.express"
                        })]);
                    A.call(this, G, Z, Y, function(...W) {
                        Ej([I, "optionalAccess", (K) => K.end, "call", (K) => K()]), J.call(this, ...W)
                    })
                };
            default:
                throw Error(`Express middleware takes 2-4 arguments. Got: ${B}`)
        }
    }

    function FC4(A, Q) {
        return A.map((B) => {
            if (typeof B === "function") return y5Q(B, Q);
            if (Array.isArray(B)) return B.map((G) => {
                if (typeof G === "function") return y5Q(G, Q);
                return G
            });
            return B
        })
    }

    function EC4(A, Q) {
        let B = A[Q];
        return A[Q] = function(...G) {
            return B.call(this, ...FC4(G, Q))
        }, A
    }

    function zC4(A, Q = []) {
        Q.forEach((B) => EC4(A, B))
    }

    function CC4(A) {
        let Q = "settings" in A;
        if (Q && A._router === void 0 && A.lazyrouter) A.lazyrouter();
        let B = Q ? A._router : A;
        if (!B) {
            YpA.DEBUG_BUILD && CU.logger.debug("Cannot instrument router for URL Parameterization (did not find a valid router)."), YpA.DEBUG_BUILD && CU.logger.debug("Routing instrumentation is currently only supported in Express 4.");
            return
        }
        let G = Object.getPrototypeOf(B),
            Z = G.process_params;
        G.process_params = function(J, X, I, W, K) {
            if (!I._reconstructedRoute) I._reconstructedRoute = "";
            let {
                layerRoutePath: V,
                isRegex: H,
                isArray: D,
                numExtraSegments: F
            } = $C4(J);
            if (V || H || D) I._hasParameters = !0;
            let E;
            if (V) E = V;
            else E = k5Q(I.originalUrl, I._reconstructedRoute, J.path) || "";
            let z = E.split("/").filter((N) => N.length > 0 && (H || D || !N.includes("*"))).join("/");
            if (z && z.length > 0) I._reconstructedRoute += `/${z}${H?"/":""}`;
            let $ = CU.getNumberOfUrlSegments(CU.stripUrlQueryAndFragment(I.originalUrl || "")) + F,
                L = CU.getNumberOfUrlSegments(I._reconstructedRoute);
            if ($ === L) {
                if (!I._hasParameters) {
                    if (I._reconstructedRoute !== I.originalUrl) I._reconstructedRoute = I.originalUrl ? CU.stripUrlQueryAndFragment(I.originalUrl) : I.originalUrl
                }
                let N = W.__sentry_transaction,
                    M = N && SL1.spanToJSON(N).data || {};
                if (N && M[SL1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] !== "custom") {
                    let R = I._reconstructedRoute || "/",
                        [j, P] = CU.extractPathForTransaction(I, {
                            path: !0,
                            method: !0,
                            customRoute: R
                        });
                    N.updateName(j), N.setAttribute(SL1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, P)
                }
            }
            return Z.call(this, J, X, I, W, K)
        }
    }
    var v5Q = (A, Q, B) => {
        if (!A || !Q || !B || Object.keys(B).length === 0 || Ej([B, "access", (W) => W[0], "optionalAccess", (W) => W.offset]) === void 0 || Ej([B, "access", (W) => W[0], "optionalAccess", (W) => W.offset]) === null) return;
        let G = B.sort((W, K) => W.offset - K.offset),
            Y = new RegExp(Q, `${Q.flags}d`).exec(A);
        if (!Y || !Y.indices) return;
        let [, ...J] = Y.indices;
        if (J.length !== G.length) return;
        let X = A,
            I = 0;
        return J.forEach((W, K) => {
            if (W) {
                let [V, H] = W, D = X.substring(0, V - I), F = `:${G[K].name}`, E = X.substring(H - I);
                X = D + F + E, I = I + (H - V - F.length)
            }
        }), X
    };

    function $C4(A) {
        let Q = Ej([A, "access", (J) => J.route, "optionalAccess", (J) => J.path]),
            B = CU.isRegExp(Q),
            G = Array.isArray(Q);
        if (!Q) {
            let [J] = CU.GLOBAL_OBJ.process.versions.node.split(".").map(Number);
            if (J >= 16) Q = v5Q(A.path, A.regexp, A.keys)
        }
        if (!Q) return {
            isRegex: B,
            isArray: G,
            numExtraSegments: 0
        };
        let Z = G ? Math.max(UC4(Q) - CU.getNumberOfUrlSegments(A.path || ""), 0) : 0;
        return {
            layerRoutePath: wC4(G, Q),
            isRegex: B,
            isArray: G,
            numExtraSegments: Z
        }
    }

    function UC4(A) {
        return A.reduce((Q, B) => {
            return Q + CU.getNumberOfUrlSegments(B.toString())
        }, 0)
    }

    function wC4(A, Q) {
        if (A) return Q.map((B) => B.toString()).join(",");
        return Q && Q.toString()
    }

    function k5Q(A, Q, B) {
        let G = CU.stripUrlQueryAndFragment(A || ""),
            Z = Ej([G, "optionalAccess", (I) => I.split, "call", (I) => I("/"), "access", (I) => I.filter, "call", (I) => I((W) => !!W)]),
            Y = 0,
            J = Ej([Q, "optionalAccess", (I) => I.split, "call", (I) => I("/"), "access", (I) => I.filter, "call", (I) => I((W) => !!W), "access", (I) => I.length]) || 0;
        return Ej([B, "optionalAccess", (I) => I.split, "call", (I) => I("/"), "access", (I) => I.filter, "call", (I) => I((W) => {
            if (Ej([Z, "optionalAccess", (K) => K[J + Y]]) === W) return Y += 1, !0;
            return !1
        }), "access", (I) => I.join, "call", (I) => I("/")])
    }
    b5Q.Express = JpA;
    b5Q.extractOriginalRoute = v5Q;
    b5Q.preventDuplicateSegments = k5Q
});
