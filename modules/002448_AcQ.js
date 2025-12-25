var AcQ = U((H1G, epQ) => {
    var {
        kConstruct: bK8
    } = coA(), {
        urlEquals: fK8,
        getFieldValues: Bg1
    } = spQ(), {
        kEnumerableProperty: Z1A,
        isDisturbed: hK8
    } = N3(), {
        webidl: s9
    } = BF(), {
        Response: gK8,
        cloneResponse: uK8,
        fromInnerResponse: mK8
    } = awA(), {
        Request: Gg,
        fromInnerRequest: dK8
    } = AZA(), {
        kState: mj
    } = fl(), {
        fetching: pK8
    } = rwA(), {
        urlIsHttpHttpsScheme: loA,
        createDeferredPromise: GZA,
        readAllBytes: cK8
    } = KN(), Gg1 = LA("node:assert");
    class py {
        #A;
        constructor() {
            if (arguments[0] !== bK8) s9.illegalConstructor();
            s9.util.markAsUncloneable(this), this.#A = arguments[1]
        }
        async match(A, Q = {}) {
            s9.brandCheck(this, py);
            let B = "Cache.match";
            s9.argumentLengthCheck(arguments, 1, B), A = s9.converters.RequestInfo(A, B, "request"), Q = s9.converters.CacheQueryOptions(Q, B, "options");
            let G = this.#G(A, Q, 1);
            if (G.length === 0) return;
            return G[0]
        }
        async matchAll(A = void 0, Q = {}) {
            s9.brandCheck(this, py);
            let B = "Cache.matchAll";
            if (A !== void 0) A = s9.converters.RequestInfo(A, B, "request");
            return Q = s9.converters.CacheQueryOptions(Q, B, "options"), this.#G(A, Q)
        }
        async add(A) {
            s9.brandCheck(this, py);
            let Q = "Cache.add";
            s9.argumentLengthCheck(arguments, 1, Q), A = s9.converters.RequestInfo(A, Q, "request");
            let B = [A];
            return await this.addAll(B)
        }
        async addAll(A) {
            s9.brandCheck(this, py);
            let Q = "Cache.addAll";
            s9.argumentLengthCheck(arguments, 1, Q);
            let B = [],
                G = [];
            for (let V of A) {
                if (V === void 0) throw s9.errors.conversionFailed({
                    prefix: Q,
                    argument: "Argument 1",
                    types: ["undefined is not allowed"]
                });
                if (V = s9.converters.RequestInfo(V), typeof V === "string") continue;
                let H = V[mj];
                if (!loA(H.url) || H.method !== "GET") throw s9.errors.exception({
                    header: Q,
                    message: "Expected http/s scheme when method is not GET."
                })
            }
            let Z = [];
            for (let V of A) {
                let H = new Gg(V)[mj];
                if (!loA(H.url)) throw s9.errors.exception({
                    header: Q,
                    message: "Expected http/s scheme."
                });
                H.initiator = "fetch", H.destination = "subresource", G.push(H);
                let D = GZA();
                Z.push(pK8({
                    request: H,
                    processResponse(F) {
                        if (F.type === "error" || F.status === 206 || F.status < 200 || F.status > 299) D.reject(s9.errors.exception({
                            header: "Cache.addAll",
                            message: "Received an invalid status code or the request failed."
                        }));
                        else if (F.headersList.contains("vary")) {
                            let E = Bg1(F.headersList.get("vary"));
                            for (let z of E)
                                if (z === "*") {
                                    D.reject(s9.errors.exception({
                                        header: "Cache.addAll",
                                        message: "invalid vary field value"
                                    }));
                                    for (let $ of Z) $.abort();
                                    return
                                }
                        }
                    },
                    processResponseEndOfBody(F) {
                        if (F.aborted) {
                            D.reject(new DOMException("aborted", "AbortError"));
                            return
                        }
                        D.resolve(F)
                    }
                })), B.push(D.promise)
            }
            let J = await Promise.all(B),
                X = [],
                I = 0;
            for (let V of J) {
                let H = {
                    type: "put",
                    request: G[I],
                    response: V
                };
                X.push(H), I++
            }
            let W = GZA(),
                K = null;
            try {
                this.#Q(X)
            } catch (V) {
                K = V
            }
            return queueMicrotask(() => {
                if (K === null) W.resolve(void 0);
                else W.reject(K)
            }), W.promise
        }
        async put(A, Q) {
            s9.brandCheck(this, py);
            let B = "Cache.put";
            s9.argumentLengthCheck(arguments, 2, B), A = s9.converters.RequestInfo(A, B, "request"), Q = s9.converters.Response(Q, B, "response");
            let G = null;
            if (A instanceof Gg) G = A[mj];
            else G = new Gg(A)[mj];
            if (!loA(G.url) || G.method !== "GET") throw s9.errors.exception({
                header: B,
                message: "Expected an http/s scheme when method is not GET"
            });
            let Z = Q[mj];
            if (Z.status === 206) throw s9.errors.exception({
                header: B,
                message: "Got 206 status"
            });
            if (Z.headersList.contains("vary")) {
                let H = Bg1(Z.headersList.get("vary"));
                for (let D of H)
                    if (D === "*") throw s9.errors.exception({
                        header: B,
                        message: "Got * vary field value"
                    })
            }
            if (Z.body && (hK8(Z.body.stream) || Z.body.stream.locked)) throw s9.errors.exception({
                header: B,
                message: "Response body is locked or disturbed"
            });
            let Y = uK8(Z),
                J = GZA();
            if (Z.body != null) {
                let D = Z.body.stream.getReader();
                cK8(D).then(J.resolve, J.reject)
            } else J.resolve(void 0);
            let X = [],
                I = {
                    type: "put",
                    request: G,
                    response: Y
                };
            X.push(I);
            let W = await J.promise;
            if (Y.body != null) Y.body.source = W;
            let K = GZA(),
                V = null;
            try {
                this.#Q(X)
            } catch (H) {
                V = H
            }
            return queueMicrotask(() => {
                if (V === null) K.resolve();
                else K.reject(V)
            }), K.promise
        }
        async delete(A, Q = {}) {
            s9.brandCheck(this, py);
            let B = "Cache.delete";
            s9.argumentLengthCheck(arguments, 1, B), A = s9.converters.RequestInfo(A, B, "request"), Q = s9.converters.CacheQueryOptions(Q, B, "options");
            let G = null;
            if (A instanceof Gg) {
                if (G = A[mj], G.method !== "GET" && !Q.ignoreMethod) return !1
            } else Gg1(typeof A === "string"), G = new Gg(A)[mj];
            let Z = [],
                Y = {
                    type: "delete",
                    request: G,
                    options: Q
                };
            Z.push(Y);
            let J = GZA(),
                X = null,
                I;
            try {
                I = this.#Q(Z)
            } catch (W) {
                X = W
            }
            return queueMicrotask(() => {
                if (X === null) J.resolve(!!I?.length);
                else J.reject(X)
            }), J.promise
        }
        async keys(A = void 0, Q = {}) {
            s9.brandCheck(this, py);
            let B = "Cache.keys";
            if (A !== void 0) A = s9.converters.RequestInfo(A, B, "request");
            Q = s9.converters.CacheQueryOptions(Q, B, "options");
            let G = null;
            if (A !== void 0) {
                if (A instanceof Gg) {
                    if (G = A[mj], G.method !== "GET" && !Q.ignoreMethod) return []
                } else if (typeof A === "string") G = new Gg(A)[mj]
            }
            let Z = GZA(),
                Y = [];
            if (A === void 0)
                for (let J of this.#A) Y.push(J[0]);
            else {
                let J = this.#B(G, Q);
                for (let X of J) Y.push(X[0])
            }
            return queueMicrotask(() => {
                let J = [];
                for (let X of Y) {
                    let I = dK8(X, new AbortController().signal, "immutable");
                    J.push(I)
                }
                Z.resolve(Object.freeze(J))
            }), Z.promise
        }
        #Q(A) {
            let Q = this.#A,
                B = [...Q],
                G = [],
                Z = [];
            try {
                for (let Y of A) {
                    if (Y.type !== "delete" && Y.type !== "put") throw s9.errors.exception({
                        header: "Cache.#batchCacheOperations",
                        message: 'operation type does not match "delete" or "put"'
                    });
                    if (Y.type === "delete" && Y.response != null) throw s9.errors.exception({
                        header: "Cache.#batchCacheOperations",
                        message: "delete operation should not have an associated response"
                    });
                    if (this.#B(Y.request, Y.options, G).length) throw new DOMException("???", "InvalidStateError");
                    let J;
                    if (Y.type === "delete") {
                        if (J = this.#B(Y.request, Y.options), J.length === 0) return [];
                        for (let X of J) {
                            let I = Q.indexOf(X);
                            Gg1(I !== -1), Q.splice(I, 1)
                        }
                    } else if (Y.type === "put") {
                        if (Y.response == null) throw s9.errors.exception({
                            header: "Cache.#batchCacheOperations",
                            message: "put operation should have an associated response"
                        });
                        let X = Y.request;
                        if (!loA(X.url)) throw s9.errors.exception({
                            header: "Cache.#batchCacheOperations",
                            message: "expected http or https scheme"
                        });
                        if (X.method !== "GET") throw s9.errors.exception({
                            header: "Cache.#batchCacheOperations",
                            message: "not get method"
                        });
                        if (Y.options != null) throw s9.errors.exception({
                            header: "Cache.#batchCacheOperations",
                            message: "options must not be defined"
                        });
                        J = this.#B(Y.request);
                        for (let I of J) {
                            let W = Q.indexOf(I);
                            Gg1(W !== -1), Q.splice(W, 1)
                        }
                        Q.push([Y.request, Y.response]), G.push([Y.request, Y.response])
                    }
                    Z.push([Y.request, Y.response])
                }
                return Z
            } catch (Y) {
                throw this.#A.length = 0, this.#A = B, Y
            }
        }
        #B(A, Q, B) {
            let G = [],
                Z = B ?? this.#A;
            for (let Y of Z) {
                let [J, X] = Y;
                if (this.#Z(A, J, X, Q)) G.push(Y)
            }
            return G
        }
        #Z(A, Q, B = null, G) {
            let Z = new URL(A.url),
                Y = new URL(Q.url);
            if (G?.ignoreSearch) Y.search = "", Z.search = "";
            if (!fK8(Z, Y, !0)) return !1;
            if (B == null || G?.ignoreVary || !B.headersList.contains("vary")) return !0;
            let J = Bg1(B.headersList.get("vary"));
            for (let X of J) {
                if (X === "*") return !1;
                let I = Q.headersList.get(X),
                    W = A.headersList.get(X);
                if (I !== W) return !1
            }
            return !0
        }
        #G(A, Q, B = 1 / 0) {
            let G = null;
            if (A !== void 0) {
                if (A instanceof Gg) {
                    if (G = A[mj], G.method !== "GET" && !Q.ignoreMethod) return []
                } else if (typeof A === "string") G = new Gg(A)[mj]
            }
            let Z = [];
            if (A === void 0)
                for (let J of this.#A) Z.push(J[1]);
            else {
                let J = this.#B(G, Q);
                for (let X of J) Z.push(X[1])
            }
            let Y = [];
            for (let J of Z) {
                let X = mK8(J, "immutable");
                if (Y.push(X.clone()), Y.length >= B) break
            }
            return Object.freeze(Y)
        }
    }
    Object.defineProperties(py.prototype, {
        [Symbol.toStringTag]: {
            value: "Cache",
            configurable: !0
        },
        match: Z1A,
        matchAll: Z1A,
        add: Z1A,
        addAll: Z1A,
        put: Z1A,
        delete: Z1A,
        keys: Z1A
    });
    var tpQ = [{
        key: "ignoreSearch",
        converter: s9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "ignoreMethod",
        converter: s9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "ignoreVary",
        converter: s9.converters.boolean,
        defaultValue: () => !1
    }];
    s9.converters.CacheQueryOptions = s9.dictionaryConverter(tpQ);
    s9.converters.MultiCacheQueryOptions = s9.dictionaryConverter([...tpQ, {
        key: "cacheName",
        converter: s9.converters.DOMString
    }]);
    s9.converters.Response = s9.interfaceConverter(gK8);
    s9.converters["sequence<RequestInfo>"] = s9.sequenceConverter(s9.converters.RequestInfo);
    epQ.exports = {
        Cache: py
    }
});
