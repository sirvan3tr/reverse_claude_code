var ia1 = U((tUG, hUB) => {
    var {
        defineProperty: i11,
        getOwnPropertyDescriptor: t33,
        getOwnPropertyNames: e33
    } = Object, A53 = Object.prototype.hasOwnProperty, _v = (A, Q) => i11(A, "name", {
        value: Q,
        configurable: !0
    }), Q53 = (A, Q) => {
        for (var B in Q) i11(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, B53 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of e33(Q))
                if (!A53.call(A, Z) && Z !== B) i11(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = t33(Q, Z)) || G.enumerable
                })
        }
        return A
    }, G53 = (A) => B53(i11({}, "__esModule", {
        value: !0
    }), A), yUB = {};
    Q53(yUB, {
        FetchHttpHandler: () => Y53,
        keepAliveSupport: () => l11,
        streamCollector: () => X53
    });
    hUB.exports = G53(yUB);
    var xUB = DUB(),
        Z53 = qUB();

    function la1(A, Q) {
        return new Request(A, Q)
    }
    _v(la1, "createRequest");

    function vUB(A = 0) {
        return new Promise((Q, B) => {
            if (A) setTimeout(() => {
                let G = Error(`Request did not complete within ${A} ms`);
                G.name = "TimeoutError", B(G)
            }, A)
        })
    }
    _v(vUB, "requestTimeout");
    var l11 = {
            supported: void 0
        },
        Y53 = class A {
            static {
                _v(this, "FetchHttpHandler")
            }
            static create(Q) {
                if (typeof Q?.handle === "function") return Q;
                return new A(Q)
            }
            constructor(Q) {
                if (typeof Q === "function") this.configProvider = Q().then((B) => B || {});
                else this.config = Q ?? {}, this.configProvider = Promise.resolve(this.config);
                if (l11.supported === void 0) l11.supported = Boolean(typeof Request < "u" && "keepalive" in la1("https://[::1]"))
            }
            destroy() {}
            async handle(Q, {
                abortSignal: B
            } = {}) {
                if (!this.config) this.config = await this.configProvider;
                let G = this.config.requestTimeout,
                    Z = this.config.keepAlive === !0,
                    Y = this.config.credentials;
                if (B?.aborted) {
                    let $ = Error("Request aborted");
                    return $.name = "AbortError", Promise.reject($)
                }
                let J = Q.path,
                    X = (0, Z53.buildQueryString)(Q.query || {});
                if (X) J += `?${X}`;
                if (Q.fragment) J += `#${Q.fragment}`;
                let I = "";
                if (Q.username != null || Q.password != null) {
                    let $ = Q.username ?? "",
                        L = Q.password ?? "";
                    I = `${$}:${L}@`
                }
                let {
                    port: W,
                    method: K
                } = Q, V = `${Q.protocol}//${I}${Q.hostname}${W?`:${W}`:""}${J}`, H = K === "GET" || K === "HEAD" ? void 0 : Q.body, D = {
                    body: H,
                    headers: new Headers(Q.headers),
                    method: K,
                    credentials: Y
                };
                if (this.config?.cache) D.cache = this.config.cache;
                if (H) D.duplex = "half";
                if (typeof AbortController < "u") D.signal = B;
                if (l11.supported) D.keepalive = Z;
                if (typeof this.config.requestInit === "function") Object.assign(D, this.config.requestInit(Q));
                let F = _v(() => {}, "removeSignalEventListener"),
                    E = la1(V, D),
                    z = [fetch(E).then(($) => {
                        let L = $.headers,
                            N = {};
                        for (let R of L.entries()) N[R[0]] = R[1];
                        if ($.body == null) return $.blob().then((R) => ({
                            response: new xUB.HttpResponse({
                                headers: N,
                                reason: $.statusText,
                                statusCode: $.status,
                                body: R
                            })
                        }));
                        return {
                            response: new xUB.HttpResponse({
                                headers: N,
                                reason: $.statusText,
                                statusCode: $.status,
                                body: $.body
                            })
                        }
                    }), vUB(G)];
                if (B) z.push(new Promise(($, L) => {
                    let N = _v(() => {
                        let M = Error("Request aborted");
                        M.name = "AbortError", L(M)
                    }, "onAbort");
                    if (typeof B.addEventListener === "function") {
                        let M = B;
                        M.addEventListener("abort", N, {
                            once: !0
                        }), F = _v(() => M.removeEventListener("abort", N), "removeSignalEventListener")
                    } else B.onabort = N
                }));
                return Promise.race(z).finally(F)
            }
            updateHttpClientConfig(Q, B) {
                this.config = void 0, this.configProvider = this.configProvider.then((G) => {
                    return G[Q] = B, G
                })
            }
            httpHandlerConfigs() {
                return this.config ?? {}
            }
        },
        J53 = SUB(),
        X53 = _v(async (A) => {
            if (typeof Blob === "function" && A instanceof Blob || A.constructor?.name === "Blob") {
                if (Blob.prototype.arrayBuffer !== void 0) return new Uint8Array(await A.arrayBuffer());
                return kUB(A)
            }
            return bUB(A)
        }, "streamCollector");
    async function kUB(A) {
        let Q = await fUB(A),
            B = (0, J53.fromBase64)(Q);
        return new Uint8Array(B)
    }
    _v(kUB, "collectBlob");
    async function bUB(A) {
        let Q = [],
            B = A.getReader(),
            G = !1,
            Z = 0;
        while (!G) {
            let {
                done: X,
                value: I
            } = await B.read();
            if (I) Q.push(I), Z += I.length;
            G = X
        }
        let Y = new Uint8Array(Z),
            J = 0;
        for (let X of Q) Y.set(X, J), J += X.length;
        return Y
    }
    _v(bUB, "collectStream");

    function fUB(A) {
        return new Promise((Q, B) => {
            let G = new FileReader;
            G.onloadend = () => {
                if (G.readyState !== 2) return B(Error("Reader aborted too early"));
                let Z = G.result ?? "",
                    Y = Z.indexOf(","),
                    J = Y > -1 ? Y + 1 : Z.length;
                Q(Z.substring(J))
            }, G.onabort = () => B(Error("Read aborted")), G.onerror = () => B(G.error), G.readAsDataURL(A)
        })
    }
    _v(fUB, "readToBase64")
});
