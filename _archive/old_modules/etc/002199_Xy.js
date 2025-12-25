var Xy = U((So4) => {
    var WAA = (A, Q) => {
            let B = [];
            if (A) B.push(A);
            if (Q)
                for (let G of Q) B.push(G);
            return B
        },
        Wl = (A, Q) => {
            return `${A||"anonymous"}${Q&&Q.length>0?` (a.k.a. ${Q.join(",")})`:""}`
        },
        Dj1 = () => {
            let A = [],
                Q = [],
                B = !1,
                G = new Set,
                Z = (V) => V.sort((H, D) => kzQ[D.step] - kzQ[H.step] || bzQ[D.priority || "normal"] - bzQ[H.priority || "normal"]),
                Y = (V) => {
                    let H = !1,
                        D = (F) => {
                            let E = WAA(F.name, F.aliases);
                            if (E.includes(V)) {
                                H = !0;
                                for (let z of E) G.delete(z);
                                return !1
                            }
                            return !0
                        };
                    return A = A.filter(D), Q = Q.filter(D), H
                },
                J = (V) => {
                    let H = !1,
                        D = (F) => {
                            if (F.middleware === V) {
                                H = !0;
                                for (let E of WAA(F.name, F.aliases)) G.delete(E);
                                return !1
                            }
                            return !0
                        };
                    return A = A.filter(D), Q = Q.filter(D), H
                },
                X = (V) => {
                    return A.forEach((H) => {
                        V.add(H.middleware, {
                            ...H
                        })
                    }), Q.forEach((H) => {
                        V.addRelativeTo(H.middleware, {
                            ...H
                        })
                    }), V.identifyOnResolve?.(K.identifyOnResolve()), V
                },
                I = (V) => {
                    let H = [];
                    return V.before.forEach((D) => {
                        if (D.before.length === 0 && D.after.length === 0) H.push(D);
                        else H.push(...I(D))
                    }), H.push(V), V.after.reverse().forEach((D) => {
                        if (D.before.length === 0 && D.after.length === 0) H.push(D);
                        else H.push(...I(D))
                    }), H
                },
                W = (V = !1) => {
                    let H = [],
                        D = [],
                        F = {};
                    return A.forEach((z) => {
                        let $ = {
                            ...z,
                            before: [],
                            after: []
                        };
                        for (let L of WAA($.name, $.aliases)) F[L] = $;
                        H.push($)
                    }), Q.forEach((z) => {
                        let $ = {
                            ...z,
                            before: [],
                            after: []
                        };
                        for (let L of WAA($.name, $.aliases)) F[L] = $;
                        D.push($)
                    }), D.forEach((z) => {
                        if (z.toMiddleware) {
                            let $ = F[z.toMiddleware];
                            if ($ === void 0) {
                                if (V) return;
                                throw Error(`${z.toMiddleware} is not found when adding ${Wl(z.name,z.aliases)} middleware ${z.relation} ${z.toMiddleware}`)
                            }
                            if (z.relation === "after") $.after.push(z);
                            if (z.relation === "before") $.before.push(z)
                        }
                    }), Z(H).map(I).reduce((z, $) => {
                        return z.push(...$), z
                    }, [])
                },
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
                        }, $ = WAA(D, E);
                        if ($.length > 0) {
                            if ($.some((L) => G.has(L))) {
                                if (!F) throw Error(`Duplicate middleware name '${Wl(D,E)}'`);
                                for (let L of $) {
                                    let N = A.findIndex((R) => R.name === L || R.aliases?.some((j) => j === L));
                                    if (N === -1) continue;
                                    let M = A[N];
                                    if (M.step !== z.step || z.priority !== M.priority) throw Error(`"${Wl(M.name,M.aliases)}" middleware with ${M.priority} priority in ${M.step} step cannot be overridden by "${Wl(D,E)}" middleware with ${z.priority} priority in ${z.step} step.`);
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
                        }, $ = WAA(D, E);
                        if ($.length > 0) {
                            if ($.some((L) => G.has(L))) {
                                if (!F) throw Error(`Duplicate middleware name '${Wl(D,E)}'`);
                                for (let L of $) {
                                    let N = Q.findIndex((R) => R.name === L || R.aliases?.some((j) => j === L));
                                    if (N === -1) continue;
                                    let M = Q[N];
                                    if (M.toMiddleware !== z.toMiddleware || M.relation !== z.relation) throw Error(`"${Wl(M.name,M.aliases)}" middleware ${M.relation} "${M.toMiddleware}" middleware cannot be overridden by "${Wl(D,E)}" middleware ${z.relation} "${z.toMiddleware}" middleware.`);
                                    Q.splice(N, 1)
                                }
                            }
                            for (let L of $) G.add(L)
                        }
                        Q.push(z)
                    },
                    clone: () => X(Dj1()),
                    use: (V) => {
                        V.applyToStack(K)
                    },
                    remove: (V) => {
                        if (typeof V === "string") return Y(V);
                        else return J(V)
                    },
                    removeByTag: (V) => {
                        let H = !1,
                            D = (F) => {
                                let {
                                    tags: E,
                                    name: z,
                                    aliases: $
                                } = F;
                                if (E && E.includes(V)) {
                                    let L = WAA(z, $);
                                    for (let N of L) G.delete(N);
                                    return H = !0, !1
                                }
                                return !0
                            };
                        return A = A.filter(D), Q = Q.filter(D), H
                    },
                    concat: (V) => {
                        let H = X(Dj1());
                        return H.use(V), H.identifyOnResolve(B || H.identifyOnResolve() || (V.identifyOnResolve?.() ?? !1)), H
                    },
                    applyToStack: X,
                    identify: () => {
                        return W(!0).map((V) => {
                            let H = V.step ?? V.relation + " " + V.toMiddleware;
                            return Wl(V.name, V.aliases) + " - " + H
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
        },
        kzQ = {
            initialize: 5,
            serialize: 4,
            build: 3,
            finalizeRequest: 2,
            deserialize: 1
        },
        bzQ = {
            high: 3,
            normal: 2,
            low: 1
        };
    So4.constructStack = Dj1
});
