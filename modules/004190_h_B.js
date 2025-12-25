var h_B = U((Az) => {
    var nH3 = Az && Az.__createBinding || (Object.create ? function(A, Q, B, G) {
            if (G === void 0) G = B;
            var Z = Object.getOwnPropertyDescriptor(Q, B);
            if (!Z || ("get" in Z ? !Q.__esModule : Z.writable || Z.configurable)) Z = {
                enumerable: !0,
                get: function() {
                    return Q[B]
                }
            };
            Object.defineProperty(A, G, Z)
        } : function(A, Q, B, G) {
            if (G === void 0) G = B;
            A[G] = Q[B]
        }),
        aH3 = Az && Az.__setModuleDefault || (Object.create ? function(A, Q) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: Q
            })
        } : function(A, Q) {
            A.default = Q
        }),
        oH3 = Az && Az.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var Q = {};
            if (A != null) {
                for (var B in A)
                    if (B !== "default" && Object.prototype.hasOwnProperty.call(A, B)) nH3(Q, A, B)
            }
            return aH3(Q, A), Q
        },
        p0A = Az && Az.__classPrivateFieldGet || function(A, Q, B, G) {
            if (B === "a" && !G) throw TypeError("Private accessor was defined without a getter");
            if (typeof Q === "function" ? A !== Q || !G : !Q.has(A)) throw TypeError("Cannot read private member from an object whose class did not declare it");
            return B === "m" ? G : B === "a" ? G.call(A) : G ? G.value : Q.get(A)
        },
        rH3 = Az && Az.__classPrivateFieldSet || function(A, Q, B, G, Z) {
            if (G === "m") throw TypeError("Private method is not writable");
            if (G === "a" && !Z) throw TypeError("Private accessor was defined without a setter");
            if (typeof Q === "function" ? A !== Q || !Z : !Q.has(A)) throw TypeError("Cannot write private member to an object whose class did not declare it");
            return G === "a" ? Z.call(A, B) : Z ? Z.value = B : Q.set(A, B), B
        },
        YQ1 = Az && Az.__importDefault || function(A) {
            return A && A.__esModule ? A : {
                default: A
            }
        },
        lJA, d0A, j_B, v_B, k_B, b_B, GQ1, T_B;
    Object.defineProperty(Az, "__esModule", {
        value: !0
    });
    Az.Gaxios = void 0;
    var sH3 = YQ1(eo1()),
        tH3 = LA("https"),
        eH3 = YQ1(Tr1()),
        AD3 = YQ1(LA("querystring")),
        QD3 = YQ1(wRB()),
        P_B = LA("url"),
        ZQ1 = xr1(),
        BD3 = PRB(),
        S_B = LA("stream"),
        GD3 = O_B(),
        x_B = gr1(),
        ZD3 = JD3() ? window.fetch : eH3.default;

    function YD3() {
        return typeof window < "u" && !!window
    }

    function JD3() {
        return YD3() && !!window.fetch
    }

    function XD3() {
        return typeof Buffer < "u"
    }

    function y_B(A, Q) {
        return !!f_B(A, Q)
    }

    function f_B(A, Q) {
        Q = Q.toLowerCase();
        for (let B of Object.keys((A === null || A === void 0 ? void 0 : A.headers) || {}))
            if (Q === B.toLowerCase()) return A.headers[B];
        return
    }
    class ur1 {
        constructor(A) {
            lJA.add(this), this.agentCache = new Map, this.defaults = A || {}, this.interceptors = {
                request: new x_B.GaxiosInterceptorManager,
                response: new x_B.GaxiosInterceptorManager
            }
        }
        async request(A = {}) {
            return A = await p0A(this, lJA, "m", b_B).call(this, A), A = await p0A(this, lJA, "m", v_B).call(this, A), p0A(this, lJA, "m", k_B).call(this, this._request(A))
        }
        async _defaultAdapter(A) {
            let B = await (A.fetchImplementation || ZD3)(A.url, A),
                G = await this.getResponseData(A, B);
            return this.translateResponse(A, B, G)
        }
        async _request(A = {}) {
            var Q;
            try {
                let B;
                if (A.adapter) B = await A.adapter(A, this._defaultAdapter.bind(this));
                else B = await this._defaultAdapter(A);
                if (!A.validateStatus(B.status)) {
                    if (A.responseType === "stream") {
                        let G = "";
                        await new Promise((Z) => {
                            (B === null || B === void 0 ? void 0 : B.data).on("data", (Y) => {
                                G += Y
                            }), (B === null || B === void 0 ? void 0 : B.data).on("end", Z)
                        }), B.data = G
                    }
                    throw new ZQ1.GaxiosError(`Request failed with status code ${B.status}`, A, B)
                }
                return B
            } catch (B) {
                let G = B instanceof ZQ1.GaxiosError ? B : new ZQ1.GaxiosError(B.message, A, void 0, B),
                    {
                        shouldRetry: Z,
                        config: Y
                    } = await (0, BD3.getRetryConfig)(G);
                if (Z && Y) return G.config.retryConfig.currentRetryAttempt = Y.retryConfig.currentRetryAttempt, A.retryConfig = (Q = G.config) === null || Q === void 0 ? void 0 : Q.retryConfig, this._request(A);
                throw G
            }
        }
        async getResponseData(A, Q) {
            switch (A.responseType) {
                case "stream":
                    return Q.body;
                case "json": {
                    let B = await Q.text();
                    try {
                        B = JSON.parse(B)
                    } catch (G) {}
                    return B
                }
                case "arraybuffer":
                    return Q.arrayBuffer();
                case "blob":
                    return Q.blob();
                case "text":
                    return Q.text();
                default:
                    return this.getResponseDataFromContentType(Q)
            }
        }
        validateStatus(A) {
            return A >= 200 && A < 300
        }
        paramsSerializer(A) {
            return AD3.default.stringify(A)
        }
        translateResponse(A, Q, B) {
            let G = {};
            return Q.headers.forEach((Z, Y) => {
                G[Y] = Z
            }), {
                config: A,
                data: B,
                headers: G,
                status: Q.status,
                statusText: Q.statusText,
                request: {
                    responseURL: Q.url
                }
            }
        }
        async getResponseDataFromContentType(A) {
            let Q = A.headers.get("Content-Type");
            if (Q === null) return A.text();
            if (Q = Q.toLowerCase(), Q.includes("application/json")) {
                let B = await A.text();
                try {
                    B = JSON.parse(B)
                } catch (G) {}
                return B
            } else if (Q.match(/^text\//)) return A.text();
            else return A.blob()
        }
        async * getMultipartRequest(A, Q) {
            let B = `--${Q}--`;
            for (let G of A) {
                let Z = G.headers["Content-Type"] || "application/octet-stream";
                if (yield `--${Q}\r
Content-Type: ${Z}\r
\r
`, typeof G.content === "string") yield G.content;
                else yield* G.content;
                yield `\r
`
            }
            yield B
        }
    }
    Az.Gaxios = ur1;
    d0A = ur1, lJA = new WeakSet, j_B = function(Q, B = []) {
        var G, Z;
        let Y = new P_B.URL(Q),
            J = [...B],
            X = ((Z = (G = process.env.NO_PROXY) !== null && G !== void 0 ? G : process.env.no_proxy) === null || Z === void 0 ? void 0 : Z.split(",")) || [];
        for (let I of X) J.push(I.trim());
        for (let I of J)
            if (I instanceof RegExp) {
                if (I.test(Y.toString())) return !1
            } else if (I instanceof P_B.URL) {
            if (I.origin === Y.origin) return !1
        } else if (I.startsWith("*.") || I.startsWith(".")) {
            let W = I.replace(/^\*\./, ".");
            if (Y.hostname.endsWith(W)) return !1
        } else if (I === Y.origin || I === Y.hostname || I === Y.href) return !1;
        return !0
    }, v_B = async function(Q) {
        let B = Promise.resolve(Q);
        for (let G of this.interceptors.request.values())
            if (G) B = B.then(G.resolved, G.rejected);
        return B
    }, k_B = async function(Q) {
        let B = Promise.resolve(Q);
        for (let G of this.interceptors.response.values())
            if (G) B = B.then(G.resolved, G.rejected);
        return B
    }, b_B = async function(Q) {
        var B, G, Z, Y;
        let J = (0, sH3.default)(!0, {}, this.defaults, Q);
        if (!J.url) throw Error("URL is required.");
        let X = J.baseUrl || J.baseURL;
        if (X) J.url = X.toString() + J.url;
        if (J.paramsSerializer = J.paramsSerializer || this.paramsSerializer, J.params && Object.keys(J.params).length > 0) {
            let K = J.paramsSerializer(J.params);
            if (K.startsWith("?")) K = K.slice(1);
            let V = J.url.toString().includes("?") ? "&" : "?";
            J.url = J.url + V + K
        }
        if (typeof Q.maxContentLength === "number") J.size = Q.maxContentLength;
        if (typeof Q.maxRedirects === "number") J.follow = Q.maxRedirects;
        if (J.headers = J.headers || {}, J.multipart === void 0 && J.data) {
            let K = typeof FormData > "u" ? !1 : (J === null || J === void 0 ? void 0 : J.data) instanceof FormData;
            if (QD3.default.readable(J.data)) J.body = J.data;
            else if (XD3() && Buffer.isBuffer(J.data)) {
                if (J.body = J.data, !y_B(J, "Content-Type")) J.headers["Content-Type"] = "application/json"
            } else if (typeof J.data === "object") {
                if (!K)
                    if (f_B(J, "content-type") === "application/x-www-form-urlencoded") J.body = J.paramsSerializer(J.data);
                    else {
                        if (!y_B(J, "Content-Type")) J.headers["Content-Type"] = "application/json";
                        J.body = JSON.stringify(J.data)
                    }
            } else J.body = J.data
        } else if (J.multipart && J.multipart.length > 0) {
            let K = (0, GD3.v4)();
            J.headers["Content-Type"] = `multipart/related; boundary=${K}`;
            let V = new S_B.PassThrough;
            J.body = V, (0, S_B.pipeline)(this.getMultipartRequest(J.multipart, K), V, () => {})
        }
        if (J.validateStatus = J.validateStatus || this.validateStatus, J.responseType = J.responseType || "unknown", !J.headers.Accept && J.responseType === "json") J.headers.Accept = "application/json";
        J.method = J.method || "GET";
        let I = J.proxy || ((B = process === null || process === void 0 ? void 0 : process.env) === null || B === void 0 ? void 0 : B.HTTPS_PROXY) || ((G = process === null || process === void 0 ? void 0 : process.env) === null || G === void 0 ? void 0 : G.https_proxy) || ((Z = process === null || process === void 0 ? void 0 : process.env) === null || Z === void 0 ? void 0 : Z.HTTP_PROXY) || ((Y = process === null || process === void 0 ? void 0 : process.env) === null || Y === void 0 ? void 0 : Y.http_proxy),
            W = p0A(this, lJA, "m", j_B).call(this, J.url, J.noProxy);
        if (J.agent);
        else if (I && W) {
            let K = await p0A(d0A, d0A, "m", T_B).call(d0A);
            if (this.agentCache.has(I)) J.agent = this.agentCache.get(I);
            else J.agent = new K(I, {
                cert: J.cert,
                key: J.key
            }), this.agentCache.set(I, J.agent)
        } else if (J.cert && J.key)
            if (this.agentCache.has(J.key)) J.agent = this.agentCache.get(J.key);
            else J.agent = new tH3.Agent({
                cert: J.cert,
                key: J.key
            }), this.agentCache.set(J.key, J.agent);
        if (typeof J.errorRedactor !== "function" && J.errorRedactor !== !1) J.errorRedactor = ZQ1.defaultErrorRedactor;
        return J
    }, T_B = async function() {
        return rH3(this, d0A, p0A(this, d0A, "f", GQ1) || (await Promise.resolve().then(() => oH3(WwA()))).HttpsProxyAgent, "f", GQ1), p0A(this, d0A, "f", GQ1)
    };
    GQ1 = {
        value: void 0
    }
});
