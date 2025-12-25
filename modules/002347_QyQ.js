var QyQ = U((Mo6) => {
    var exQ = qk1(),
        $o6 = dxQ(),
        Uo6 = txQ();

    function AyQ(A, Q) {
        return new Request(A, Q)
    }

    function wo6(A = 0) {
        return new Promise((Q, B) => {
            if (A) setTimeout(() => {
                let G = Error(`Request did not complete within ${A} ms`);
                G.name = "TimeoutError", B(G)
            }, A)
        })
    }
    var lnA = {
        supported: void 0
    };
    class jk1 {
        config;
        configProvider;
        static create(A) {
            if (typeof A?.handle === "function") return A;
            return new jk1(A)
        }
        constructor(A) {
            if (typeof A === "function") this.configProvider = A().then((Q) => Q || {});
            else this.config = A ?? {}, this.configProvider = Promise.resolve(this.config);
            if (lnA.supported === void 0) lnA.supported = Boolean(typeof Request < "u" && "keepalive" in AyQ("https://[::1]"))
        }
        destroy() {}
        async handle(A, {
            abortSignal: Q,
            requestTimeout: B
        } = {}) {
            if (!this.config) this.config = await this.configProvider;
            let G = B ?? this.config.requestTimeout,
                Z = this.config.keepAlive === !0,
                Y = this.config.credentials;
            if (Q?.aborted) {
                let $ = Error("Request aborted");
                return $.name = "AbortError", Promise.reject($)
            }
            let J = A.path,
                X = $o6.buildQueryString(A.query || {});
            if (X) J += `?${X}`;
            if (A.fragment) J += `#${A.fragment}`;
            let I = "";
            if (A.username != null || A.password != null) {
                let $ = A.username ?? "",
                    L = A.password ?? "";
                I = `${$}:${L}@`
            }
            let {
                port: W,
                method: K
            } = A, V = `${A.protocol}//${I}${A.hostname}${W?`:${W}`:""}${J}`, H = K === "GET" || K === "HEAD" ? void 0 : A.body, D = {
                body: H,
                headers: new Headers(A.headers),
                method: K,
                credentials: Y
            };
            if (this.config?.cache) D.cache = this.config.cache;
            if (H) D.duplex = "half";
            if (typeof AbortController < "u") D.signal = Q;
            if (lnA.supported) D.keepalive = Z;
            if (typeof this.config.requestInit === "function") Object.assign(D, this.config.requestInit(A));
            let F = () => {},
                E = AyQ(V, D),
                z = [fetch(E).then(($) => {
                    let L = $.headers,
                        N = {};
                    for (let R of L.entries()) N[R[0]] = R[1];
                    if ($.body == null) return $.blob().then((R) => ({
                        response: new exQ.HttpResponse({
                            headers: N,
                            reason: $.statusText,
                            statusCode: $.status,
                            body: R
                        })
                    }));
                    return {
                        response: new exQ.HttpResponse({
                            headers: N,
                            reason: $.statusText,
                            statusCode: $.status,
                            body: $.body
                        })
                    }
                }), wo6(G)];
            if (Q) z.push(new Promise(($, L) => {
                let N = () => {
                    let M = Error("Request aborted");
                    M.name = "AbortError", L(M)
                };
                if (typeof Q.addEventListener === "function") {
                    let M = Q;
                    M.addEventListener("abort", N, {
                        once: !0
                    }), F = () => M.removeEventListener("abort", N)
                } else Q.onabort = N
            }));
            return Promise.race(z).finally(F)
        }
        updateHttpClientConfig(A, Q) {
            this.config = void 0, this.configProvider = this.configProvider.then((B) => {
                return B[A] = Q, B
            })
        }
        httpHandlerConfigs() {
            return this.config ?? {}
        }
    }
    var qo6 = async (A) => {
        if (typeof Blob === "function" && A instanceof Blob || A.constructor?.name === "Blob") {
            if (Blob.prototype.arrayBuffer !== void 0) return new Uint8Array(await A.arrayBuffer());
            return No6(A)
        }
        return Lo6(A)
    };
    async function No6(A) {
        let Q = await Oo6(A),
            B = Uo6.fromBase64(Q);
        return new Uint8Array(B)
    }
    async function Lo6(A) {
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

    function Oo6(A) {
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
    Mo6.FetchHttpHandler = jk1;
    Mo6.keepAliveSupport = lnA;
    Mo6.streamCollector = qo6
});
