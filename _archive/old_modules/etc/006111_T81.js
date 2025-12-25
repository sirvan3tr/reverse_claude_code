class T81 {
    constructor(A, Q) {
        this._url = A, this._resourceMetadataUrl = void 0, this._scope = void 0, this._eventSourceInit = Q === null || Q === void 0 ? void 0 : Q.eventSourceInit, this._requestInit = Q === null || Q === void 0 ? void 0 : Q.requestInit, this._authProvider = Q === null || Q === void 0 ? void 0 : Q.authProvider, this._fetch = Q === null || Q === void 0 ? void 0 : Q.fetch, this._fetchWithInit = F81(Q === null || Q === void 0 ? void 0 : Q.fetch, Q === null || Q === void 0 ? void 0 : Q.requestInit)
    }
    async _authThenStart() {
        var A;
        if (!this._authProvider) throw new _F("No auth provider");
        let Q;
        try {
            Q = await NR(this._authProvider, {
                serverUrl: this._url,
                resourceMetadataUrl: this._resourceMetadataUrl,
                scope: this._scope,
                fetchFn: this._fetchWithInit
            })
        } catch (B) {
            throw (A = this.onerror) === null || A === void 0 || A.call(this, B), B
        }
        if (Q !== "AUTHORIZED") throw new _F;
        return await this._startOrAuth()
    }
    async _commonHeaders() {
        var A;
        let Q = {};
        if (this._authProvider) {
            let G = await this._authProvider.tokens();
            if (G) Q.Authorization = `Bearer ${G.access_token}`
        }
        if (this._protocolVersion) Q["mcp-protocol-version"] = this._protocolVersion;
        let B = QWA((A = this._requestInit) === null || A === void 0 ? void 0 : A.headers);
        return new Headers({
            ...Q,
            ...B
        })
    }
    _startOrAuth() {
        var A, Q, B;
        let G = (B = (Q = (A = this === null || this === void 0 ? void 0 : this._eventSourceInit) === null || A === void 0 ? void 0 : A.fetch) !== null && Q !== void 0 ? Q : this._fetch) !== null && B !== void 0 ? B : fetch;
        return new Promise((Z, Y) => {
            this._eventSource = new AWA(this._url.href, {
                ...this._eventSourceInit,
                fetch: async (J, X) => {
                    let I = await this._commonHeaders();
                    I.set("Accept", "text/event-stream");
                    let W = await G(J, {
                        ...X,
                        headers: I
                    });
                    if (W.status === 401 && W.headers.has("www-authenticate")) {
                        let {
                            resourceMetadataUrl: K,
                            scope: V
                        } = JWA(W);
                        this._resourceMetadataUrl = K, this._scope = V
                    }
                    return W
                }
            }), this._abortController = new AbortController, this._eventSource.onerror = (J) => {
                var X;
                if (J.code === 401 && this._authProvider) {
                    this._authThenStart().then(Z, Y);
                    return
                }
                let I = new FA2(J.code, J.message, J);
                Y(I), (X = this.onerror) === null || X === void 0 || X.call(this, I)
            }, this._eventSource.onopen = () => {}, this._eventSource.addEventListener("endpoint", (J) => {
                var X;
                let I = J;
                try {
                    if (this._endpoint = new URL(I.data, this._url), this._endpoint.origin !== this._url.origin) throw Error(`Endpoint origin does not match connection origin: ${this._endpoint.origin}`)
                } catch (W) {
                    Y(W), (X = this.onerror) === null || X === void 0 || X.call(this, W), this.close();
                    return
                }
                Z()
            }), this._eventSource.onmessage = (J) => {
                var X, I;
                let W = J,
                    K;
                try {
                    K = Zk.parse(JSON.parse(W.data))
                } catch (V) {
                    (X = this.onerror) === null || X === void 0 || X.call(this, V);
                    return
                }(I = this.onmessage) === null || I === void 0 || I.call(this, K)
            }
        })
    }
    async start() {
        if (this._eventSource) throw Error("SSEClientTransport already started! If using Client class, note that connect() calls start() automatically.");
        return await this._startOrAuth()
    }
    async finishAuth(A) {
        if (!this._authProvider) throw new _F("No auth provider");
        if (await NR(this._authProvider, {
                serverUrl: this._url,
                authorizationCode: A,
                resourceMetadataUrl: this._resourceMetadataUrl,
                scope: this._scope,
                fetchFn: this._fetchWithInit
            }) !== "AUTHORIZED") throw new _F("Failed to authorize")
    }
    async close() {
        var A, Q, B;
        (A = this._abortController) === null || A === void 0 || A.abort(), (Q = this._eventSource) === null || Q === void 0 || Q.close(), (B = this.onclose) === null || B === void 0 || B.call(this)
    }
    async send(A) {
        var Q, B, G;
        if (!this._endpoint) throw Error("Not connected");
        try {
            let Z = await this._commonHeaders();
            Z.set("content-type", "application/json");
            let Y = {
                    ...this._requestInit,
                    method: "POST",
                    headers: Z,
                    body: JSON.stringify(A),
                    signal: (Q = this._abortController) === null || Q === void 0 ? void 0 : Q.signal
                },
                J = await ((B = this._fetch) !== null && B !== void 0 ? B : fetch)(this._endpoint, Y);
            if (!J.ok) {
                let X = await J.text().catch(() => null);
                if (J.status === 401 && this._authProvider) {
                    let {
                        resourceMetadataUrl: I,
                        scope: W
                    } = JWA(J);
                    if (this._resourceMetadataUrl = I, this._scope = W, await NR(this._authProvider, {
                            serverUrl: this._url,
                            resourceMetadataUrl: this._resourceMetadataUrl,
                            scope: this._scope,
                            fetchFn: this._fetchWithInit
                        }) !== "AUTHORIZED") throw new _F;
                    return this.send(A)
                }
                throw Error(`Error POSTing to endpoint (HTTP ${J.status}): ${X}`)
            }
        } catch (Z) {
            throw (G = this.onerror) === null || G === void 0 || G.call(this, Z), Z
        }
    }
    setProtocolVersion(A) {
        this._protocolVersion = A
    }
}
