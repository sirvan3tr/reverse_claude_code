class lG {
    constructor({
        baseURL: A = UOA("ANTHROPIC_BASE_URL"),
        apiKey: Q = UOA("ANTHROPIC_API_KEY") ?? null,
        authToken: B = UOA("ANTHROPIC_AUTH_TOKEN") ?? null,
        ...G
    } = {}) {
        Sa1.add(this), v11.set(this, void 0);
        let Z = {
            apiKey: Q,
            authToken: B,
            ...G,
            baseURL: A || "https://api.anthropic.com"
        };
        if (!Z.dangerouslyAllowBrowser && SCB()) throw new U2(`It looks like you're running in a browser-like environment.

This is disabled by default, as it risks exposing your secret API credentials to attackers.
If you understand the risks and have appropriate mitigations in place,
you can set the \`dangerouslyAllowBrowser\` option to \`true\`, e.g.,

new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
`);
        this.baseURL = Z.baseURL, this.timeout = Z.timeout ?? xa1.DEFAULT_TIMEOUT, this.logger = Z.logger ?? console;
        let Y = "warn";
        this.logLevel = Y, this.logLevel = Tn1(Z.logLevel, "ClientOptions.logLevel", this) ?? Tn1(UOA("ANTHROPIC_LOG"), "process.env['ANTHROPIC_LOG']", this) ?? Y, this.fetchOptions = Z.fetchOptions, this.maxRetries = Z.maxRetries ?? 2, this.fetch = Z.fetch ?? CzB(), M2(this, v11, yCB, "f"), this._options = Z, this.apiKey = typeof Q === "string" ? Q : null, this.authToken = B
    }
    withOptions(A) {
        return new this.constructor({
            ...this._options,
            baseURL: this.baseURL,
            maxRetries: this.maxRetries,
            timeout: this.timeout,
            logger: this.logger,
            logLevel: this.logLevel,
            fetch: this.fetch,
            fetchOptions: this.fetchOptions,
            apiKey: this.apiKey,
            authToken: this.authToken,
            ...A
        })
    }
    defaultQuery() {
        return this._options.defaultQuery
    }
    validateHeaders({
        values: A,
        nulls: Q
    }) {
        if (A.get("x-api-key") || A.get("authorization")) return;
        if (this.apiKey && A.get("x-api-key")) return;
        if (Q.has("x-api-key")) return;
        if (this.authToken && A.get("authorization")) return;
        if (Q.has("authorization")) return;
        throw Error('Could not resolve authentication method. Expected either apiKey or authToken to be set. Or for one of the "X-Api-Key" or "Authorization" headers to be explicitly omitted')
    }
    async authHeaders(A) {
        return M6([await this.apiKeyAuth(A), await this.bearerAuth(A)])
    }
    async apiKeyAuth(A) {
        if (this.apiKey == null) return;
        return M6([{
            "X-Api-Key": this.apiKey
        }])
    }
    async bearerAuth(A) {
        if (this.authToken == null) return;
        return M6([{
            Authorization: `Bearer ${this.authToken}`
        }])
    }
    stringifyQuery(A) {
        return Object.entries(A).filter(([Q, B]) => typeof B < "u").map(([Q, B]) => {
            if (typeof B === "string" || typeof B === "number" || typeof B === "boolean") return `${encodeURIComponent(Q)}=${encodeURIComponent(B)}`;
            if (B === null) return `${encodeURIComponent(Q)}=`;
            throw new U2(`Cannot stringify type ${typeof B}; Expected string, number, boolean, or null. If you need to pass nested query parameters, you can manually encode them, e.g. { query: { 'foo[key1]': value1, 'foo[key2]': value2 } }, and please open a GitHub issue requesting better support for your use case.`)
        }).join("&")
    }
    getUserAgent() {
        return `${this.constructor.name}/JS ${Zn}`
    }
    defaultIdempotencyKey() {
        return `stainless-node-retry-${Qa1()}`
    }
    makeStatusError(A, Q, B, G) {
        return F9.generate(A, Q, B, G)
    }
    buildURL(A, Q, B) {
        let G = !p0(this, Sa1, "m", rCB).call(this) && B || this.baseURL,
            Z = LzB(A) ? new URL(A) : new URL(G + (G.endsWith("/") && A.startsWith("/") ? A.slice(1) : A)),
            Y = this.defaultQuery();
        if (!OzB(Y)) Q = {
            ...Y,
            ...Q
        };
        if (typeof Q === "object" && Q && !Array.isArray(Q)) Z.search = this.stringifyQuery(Q);
        return Z.toString()
    }
    _calculateNonstreamingTimeout(A) {
        if (3600 * A / 128000 > 600) throw new U2("Streaming is required for operations that may take longer than 10 minutes. See https://github.com/anthropics/anthropic-sdk-typescript#streaming-responses for more details");
        return 600000
    }
    async prepareOptions(A) {}
    async prepareRequest(A, {
        url: Q,
        options: B
    }) {}
    get(A, Q) {
        return this.methodRequest("get", A, Q)
    }
    post(A, Q) {
        return this.methodRequest("post", A, Q)
    }
    patch(A, Q) {
        return this.methodRequest("patch", A, Q)
    }
    put(A, Q) {
        return this.methodRequest("put", A, Q)
    }
    delete(A, Q) {
        return this.methodRequest("delete", A, Q)
    }
    methodRequest(A, Q, B) {
        return this.request(Promise.resolve(B).then((G) => {
            return {
                method: A,
                path: Q,
                ...G
            }
        }))
    }
    request(A, Q = null) {
        return new v0A(this, this.makeRequest(A, Q, void 0))
    }
    async makeRequest(A, Q, B) {
        let G = await A,
            Z = G.maxRetries ?? this.maxRetries;
        if (Q == null) Q = Z;
        await this.prepareOptions(G);
        let {
            req: Y,
            url: J,
            timeout: X
        } = await this.buildRequest(G, {
            retryCount: Z - Q
        });
        await this.prepareRequest(Y, {
            url: J,
            options: G
        });
        let I = "log_" + (Math.random() * 16777216 | 0).toString(16).padStart(6, "0"),
            W = B === void 0 ? "" : `, retryOf: ${B}`,
            K = Date.now();
        if (uH(this).debug(`[${I}] sending request`, ug({
                retryOfRequestLogID: B,
                method: G.method,
                url: J,
                options: G,
                headers: Y.headers
            })), G.signal?.aborted) throw new LX;
        let V = new AbortController,
            H = await this.fetchWithTimeout(J, Y, X, V).catch(kLA),
            D = Date.now();
        if (H instanceof globalThis.Error) {
            let z = `retrying, ${Q} attempts remaining`;
            if (G.signal?.aborted) throw new LX;
            let $ = gg(H) || /timed? ?out/i.test(String(H) + ("cause" in H ? String(H.cause) : ""));
            if (Q) return uH(this).info(`[${I}] connection ${$?"timed out":"failed"} - ${z}`), uH(this).debug(`[${I}] connection ${$?"timed out":"failed"} (${z})`, ug({
                retryOfRequestLogID: B,
                url: J,
                durationMs: D - K,
                message: H.message
            })), this.retryRequest(G, Q, B ?? I);
            if (uH(this).info(`[${I}] connection ${$?"timed out":"failed"} - error; no more retries left`), uH(this).debug(`[${I}] connection ${$?"timed out":"failed"} (error; no more retries left)`, ug({
                    retryOfRequestLogID: B,
                    url: J,
                    durationMs: D - K,
                    message: H.message
                })), $) throw new Ov;
            throw new SC({
                cause: H
            })
        }
        let F = [...H.headers.entries()].filter(([z]) => z === "request-id").map(([z, $]) => ", " + z + ": " + JSON.stringify($)).join(""),
            E = `[${I}${W}${F}] ${Y.method} ${J} ${H.ok?"succeeded":"failed"} with status ${H.status} in ${D-K}ms`;
        if (!H.ok) {
            let z = await this.shouldRetry(H);
            if (Q && z) {
                let j = `retrying, ${Q} attempts remaining`;
                return await $zB(H.body), uH(this).info(`${E} - ${j}`), uH(this).debug(`[${I}] response error (${j})`, ug({
                    retryOfRequestLogID: B,
                    url: H.url,
                    status: H.status,
                    headers: H.headers,
                    durationMs: D - K
                })), this.retryRequest(G, Q, B ?? I, H.headers)
            }
            let $ = z ? "error; no more retries left" : "error; not retryable";
            uH(this).info(`${E} - ${$}`);
            let L = await H.text().catch((j) => kLA(j).message),
                N = sA1(L),
                M = N ? void 0 : L;
            throw uH(this).debug(`[${I}] response error (${$})`, ug({
                retryOfRequestLogID: B,
                url: H.url,
                status: H.status,
                headers: H.headers,
                message: M,
                durationMs: Date.now() - K
            })), this.makeStatusError(H.status, N, M, H.headers)
        }
        return uH(this).info(E), uH(this).debug(`[${I}] response start`, ug({
            retryOfRequestLogID: B,
            url: H.url,
            status: H.status,
            headers: H.headers,
            durationMs: D - K
        })), {
            response: H,
            options: G,
            controller: V,
            requestLogID: I,
            retryOfRequestLogID: B,
            startTime: K
        }
    }
    getAPIList(A, Q, B) {
        return this.requestAPIList(Q, {
            method: "get",
            path: A,
            ...B
        })
    }
    requestAPIList(A, Q) {
        let B = this.makeRequest(Q, null, void 0);
        return new L11(this, B, A)
    }
    async fetchWithTimeout(A, Q, B, G) {
        let {
            signal: Z,
            method: Y,
            ...J
        } = Q || {};
        if (Z) Z.addEventListener("abort", () => G.abort());
        let X = setTimeout(() => G.abort(), B),
            I = globalThis.ReadableStream && J.body instanceof globalThis.ReadableStream || typeof J.body === "object" && J.body !== null && Symbol.asyncIterator in J.body,
            W = {
                signal: G.signal,
                ...I ? {
                    duplex: "half"
                } : {},
                method: "GET",
                ...J
            };
        if (Y) W.method = Y.toUpperCase();
        try {
            return await this.fetch.call(void 0, A, W)
        } finally {
            clearTimeout(X)
        }
    }
    async shouldRetry(A) {
        let Q = A.headers.get("x-should-retry");
        if (Q === "true") return !0;
        if (Q === "false") return !1;
        if (A.status === 408) return !0;
        if (A.status === 409) return !0;
        if (A.status === 429) return !0;
        if (A.status >= 500) return !0;
        return !1
    }
    async retryRequest(A, Q, B, G) {
        let Z, Y = G?.get("retry-after-ms");
        if (Y) {
            let X = parseFloat(Y);
            if (!Number.isNaN(X)) Z = X
        }
        let J = G?.get("retry-after");
        if (J && !Z) {
            let X = parseFloat(J);
            if (!Number.isNaN(X)) Z = X * 1000;
            else Z = Date.parse(J) - Date.now()
        }
        if (!(Z && 0 <= Z && Z < 60000)) {
            let X = A.maxRetries ?? this.maxRetries;
            Z = this.calculateDefaultRetryTimeoutMillis(Q, X)
        }
        return await _CB(Z), this.makeRequest(A, Q - 1, B)
    }
    calculateDefaultRetryTimeoutMillis(A, Q) {
        let Z = Q - A,
            Y = Math.min(0.5 * Math.pow(2, Z), 8),
            J = 1 - Math.random() * 0.25;
        return Y * J * 1000
    }
    calculateNonstreamingTimeout(A, Q) {
        if (3600000 * A / 128000 > 600000 || Q != null && A > Q) throw new U2("Streaming is required for operations that may take longer than 10 minutes. See https://github.com/anthropics/anthropic-sdk-typescript#long-requests for more details");
        return 600000
    }
    async buildRequest(A, {
        retryCount: Q = 0
    } = {}) {
        let B = {
                ...A
            },
            {
                method: G,
                path: Z,
                query: Y,
                defaultBaseURL: J
            } = B,
            X = this.buildURL(Z, Y, J);
        if ("timeout" in B) RzB("timeout", B.timeout);
        B.timeout = B.timeout ?? this.timeout;
        let {
            bodyHeaders: I,
            body: W
        } = this.buildBody({
            options: B
        }), K = await this.buildHeaders({
            options: A,
            method: G,
            bodyHeaders: I,
            retryCount: Q
        });
        return {
            req: {
                method: G,
                headers: K,
                ...B.signal && {
                    signal: B.signal
                },
                ...globalThis.ReadableStream && W instanceof globalThis.ReadableStream && {
                    duplex: "half"
                },
                ...W && {
                    body: W
                },
                ...this.fetchOptions ?? {},
                ...B.fetchOptions ?? {}
            },
            url: X,
            timeout: B.timeout
        }
    }
    async buildHeaders({
        options: A,
        method: Q,
        bodyHeaders: B,
        retryCount: G
    }) {
        let Z = {};
        if (this.idempotencyHeader && Q !== "get") {
            if (!A.idempotencyKey) A.idempotencyKey = this.defaultIdempotencyKey();
            Z[this.idempotencyHeader] = A.idempotencyKey
        }
        let Y = M6([Z, {
            Accept: "application/json",
            "User-Agent": this.getUserAgent(),
            "X-Stainless-Retry-Count": String(G),
            ...A.timeout ? {
                "X-Stainless-Timeout": String(Math.trunc(A.timeout / 1000))
            } : {},
            ...xCB(),
            ...this._options.dangerouslyAllowBrowser ? {
                "anthropic-dangerous-direct-browser-access": "true"
            } : void 0,
            "anthropic-version": "2023-06-01"
        }, await this.authHeaders(A), this._options.defaultHeaders, B, A.headers]);
        return this.validateHeaders(Y), Y.values
    }
    buildBody({
        options: {
            body: A,
            headers: Q
        }
    }) {
        if (!A) return {
            bodyHeaders: void 0,
            body: void 0
        };
        let B = M6([Q]);
        if (ArrayBuffer.isView(A) || A instanceof ArrayBuffer || A instanceof DataView || typeof A === "string" && B.values.has("content-type") || globalThis.Blob && A instanceof globalThis.Blob || A instanceof FormData || A instanceof URLSearchParams || globalThis.ReadableStream && A instanceof globalThis.ReadableStream) return {
            bodyHeaders: void 0,
            body: A
        };
        else if (typeof A === "object" && ((Symbol.asyncIterator in A) || (Symbol.iterator in A) && ("next" in A) && typeof A.next === "function")) return {
            bodyHeaders: void 0,
            body: oA1(A)
        };
        else return p0(this, v11, "f").call(this, {
            body: A,
            headers: B
        })
    }
}
