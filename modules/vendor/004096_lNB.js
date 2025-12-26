var lNB = U((fwG, cNB) => {
    var {
        defineProperty: U01,
        getOwnPropertyDescriptor: aZ3,
        getOwnPropertyNames: oZ3
    } = Object, rZ3 = Object.prototype.hasOwnProperty, rM = (A, Q) => U01(A, "name", {
        value: Q,
        configurable: !0
    }), sZ3 = (A, Q) => {
        for (var B in Q) U01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, tZ3 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of oZ3(Q))
                if (!rZ3.call(A, Z) && Z !== B) U01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = aZ3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, eZ3 = (A) => tZ3(U01({}, "__esModule", {
        value: !0
    }), A), pNB = {};
    sZ3(pNB, {
        constructStack: () => $o1
    });
    cNB.exports = eZ3(pNB);
    var u0A = rM((A, Q) => {
            let B = [];
            if (A) B.push(A);
            if (Q)
                for (let G of Q) B.push(G);
            return B
        }, "getAllAliases"),
        Dn = rM((A, Q) => {
            return `${A||"anonymous"}${Q&&Q.length>0?` (a.k.a. ${Q.join(",")})`:""}`
        }, "getMiddlewareNameWithAliases"),
        $o1 = rM(() => {
            let A = [],
                Q = [],
                B = !1,
                G = new Set,
                Z = rM((V) => V.sort((H, D) => mNB[D.step] - mNB[H.step] || dNB[D.priority || "normal"] - dNB[H.priority || "normal"]), "sort"),
                Y = rM((V) => {
                    let H = !1,
                        D = rM((F) => {
                            let E = u0A(F.name, F.aliases);
                            if (E.includes(V)) {
                                H = !0;
                                for (let z of E) G.delete(z);
                                return !1
                            }
                            return !0
                        }, "filterCb");
                    return A = A.filter(D), Q = Q.filter(D), H
                }, "removeByName"),
                J = rM((V) => {
                    let H = !1,
                        D = rM((F) => {
                            if (F.middleware === V) {
                                H = !0;
                                for (let E of u0A(F.name, F.aliases)) G.delete(E);
                                return !1
                            }
                            return !0
                        }, "filterCb");
                    return A = A.filter(D), Q = Q.filter(D), H
                }, "removeByReference"),
                X = rM((V) => {
                    var H;
                    return A.forEach((D) => {
                        V.add(D.middleware, {
                            ...D
                        })
                    }), Q.forEach((D) => {
                        V.addRelativeTo(D.middleware, {
                            ...D
                        })
                    }), (H = V.identifyOnResolve) == null || H.call(V, K.identifyOnResolve()), V
                }, "cloneTo"),
                I = rM((V) => {
                    let H = [];
                    return V.before.forEach((D) => {
                        if (D.before.length === 0 && D.after.length === 0) H.push(D);
                        else H.push(...I(D))
                    }), H.push(V), V.after.reverse().forEach((D) => {
                        if (D.before.length === 0 && D.after.length === 0) H.push(D);
                        else H.push(...I(D))
                    }), H
                }, "expandRelativeMiddlewareList"),
                W = rM((V = !1) => {
                    let H = [],
                        D = [],
                        F = {};
                    return A.forEach((z) => {
                        let $ = {
                            ...z,
                            before: [],
                            after: []
                        };
                        for (let L of u0A($.name, $.aliases)) F[L] = $;
                        H.push($)
                    }), Q.forEach((z) => {
                        let $ = {
                            ...z,
                            before: [],
                            after: []
                        };
                        for (let L of u0A($.name, $.aliases)) F[L] = $;
                        D.push($)
                    }), D.forEach((z) => {
                        if (z.toMiddleware) {
                            let $ = F[z.toMiddleware];
                            if ($ === void 0) {
                                if (V) return;
                                throw Error(`${z.toMiddleware} is not found when adding ${Dn(z.name,z.aliases)} middleware ${z.relation} ${z.toMiddleware}`)
                            }
                            if (z.relation === "after") $.after.push(z);
                            if (z.relation === "before") $.before.push(z)
                        }
                    }), Z(H).map(I).reduce((z, $) => {
                        return z.push(...$), z
                    }, [])
                }, "getMiddlewareList"),
                K = {
                    add: (V, H = {}) => {
                        let {
                            name: D,
                            override: F,
                            aliases: E
                        } = H, z = {
                            step: "initialize",
                            priority: "normal",
                            middleware: V,
                            ...H
                        }, $ = u0A(D, E);
                        if ($.length > 0) {
                            if ($.some((L) => G.has(L))) {
                                if (!F) throw Error(`Duplicate middleware name '${Dn(D,E)}'`);
                                for (let L of $) {
                                    let N = A.findIndex((R) => {
                                        var j;
                                        return R.name === L || ((j = R.aliases) == null ? void 0 : j.some((P) => P === L))
                                    });
                                    if (N === -1) continue;
                                    let M = A[N];
                                    if (M.step !== z.step || z.priority !== M.priority) throw Error(`"${Dn(M.name,M.aliases)}" middleware with ${M.priority} priority in ${M.step} step cannot be overridden by "${Dn(D,E)}" middleware with ${z.priority} priority in ${z.step} step.`);
                                    A.splice(N, 1)
                                }
                            }
                            for (let L of $) G.add(L)
                        }
                        A.push(z)
                    },
                    addRelativeTo: (V, H) => {
                        let {
                            name: D,
                            override: F,
                            aliases: E
                        } = H, z = {
                            middleware: V,
                            ...H
                        }, $ = u0A(D, E);
                        if ($.length > 0) {
                            if ($.some((L) => G.has(L))) {
                                if (!F) throw Error(`Duplicate middleware name '${Dn(D,E)}'`);
                                for (let L of $) {
                                    let N = Q.findIndex((R) => {
                                        var j;
                                        return R.name === L || ((j = R.aliases) == null ? void 0 : j.some((P) => P === L))
                                    });
                                    if (N === -1) continue;
                                    let M = Q[N];
                                    if (M.toMiddleware !== z.toMiddleware || M.relation !== z.relation) throw Error(`"${Dn(M.name,M.aliases)}" middleware ${M.relation} "${M.toMiddleware}" middleware cannot be overridden by "${Dn(D,E)}" middleware ${z.relation} "${z.toMiddleware}" middleware.`);
                                    Q.splice(N, 1)
                                }
                            }
                            for (let L of $) G.add(L)
                        }
                        Q.push(z)
                    },
                    clone: () => X($o1()),
                    use: (V) => {
                        V.applyToStack(K)
                    },
                    remove: (V) => {
                        if (typeof V === "string") return Y(V);
                        else return J(V)
                    },
                    removeByTag: (V) => {
                        let H = !1,
                            D = rM((F) => {
                                let {
                                    tags: E,
                                    name: z,
                                    aliases: $
                                } = F;
                                if (E && E.includes(V)) {
                                    let L = u0A(z, $);
                                    for (let N of L) G.delete(N);
                                    return H = !0, !1
                                }
                                return !0
                            }, "filterCb");
                        return A = A.filter(D), Q = Q.filter(D), H
                    },
                    concat: (V) => {
                        var H;
                        let D = X($o1());
                        return D.use(V), D.identifyOnResolve(B || D.identifyOnResolve() || (((H = V.identifyOnResolve) == null ? void 0 : H.call(V)) ?? !1)), D
                    },
                    applyToStack: X,
                    identify: () => {
                        return W(!0).map((V) => {
                            let H = V.step ?? V.relation + " " + V.toMiddleware;
                            return Dn(V.name, V.aliases) + " - " + H
                        })
                    },
                    identifyOnResolve(V) {
                        if (typeof V === "boolean") B = V;
                        return B
                    },
                    resolve: (V, H) => {
                        for (let D of W().map((F) => F.middleware).reverse()) V = D(V, H);
                        if (B) console.log(K.identify());
                        return V
                    }
                };
            return K
        }, "constructStack"),
        mNB = {
            initialize: 5,
            serialize: 4,
            build: 3,
            finalizeRequest: 2,
            deserialize: 1
        },
        dNB = {
            high: 3,
            normal: 2,
            low: 1
        }
});
