class i30 {
    constructor(A, Q) {
        var B;
        this._hasCompletedAuthFlow = !1, this._url = A, this._resourceMetadataUrl = void 0, this._scope = void 0, this._requestInit = Q === null || Q === void 0 ? void 0 : Q.requestInit, this._authProvider = Q === null || Q === void 0 ? void 0 : Q.authProvider, this._fetch = Q === null || Q === void 0 ? void 0 : Q.fetch, this._fetchWithInit = F81(Q === null || Q === void 0 ? void 0 : Q.fetch, Q === null || Q === void 0 ? void 0 : Q.requestInit), this._sessionId = Q === null || Q === void 0 ? void 0 : Q.sessionId, this._reconnectionOptions = (B = Q === null || Q === void 0 ? void 0 : Q.reconnectionOptions) !== null && B !== void 0 ? B : nr3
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
        return await this._startOrAuthSse({
            resumptionToken: void 0
        })
    }
    async _commonHeaders() {
        var A;
        let Q = {};
        if (this._authProvider) {
            let G = await this._authProvider.tokens();
            if (G) Q.Authorization = `Bearer ${G.access_token}`
        }
        if (this._sessionId) Q["mcp-session-id"] = this._sessionId;
        if (this._protocolVersion) Q["mcp-protocol-version"] = this._protocolVersion;
        let B = QWA((A = this._requestInit) === null || A === void 0 ? void 0 : A.headers);
        return new Headers({
            ...Q,
            ...B
        })
    }
    async _startOrAuthSse(A) {
        var Q, B, G, Z;
        let {
            resumptionToken: Y
        } = A;
        try {
            let J = await this._commonHeaders();
            if (J.set("Accept", "text/event-stream"), Y) J.set("last-event-id", Y);
            let X = await ((Q = this._fetch) !== null && Q !== void 0 ? Q : fetch)(this._url, {
                method: "GET",
                headers: J,
                signal: (B = this._abortController) === null || B === void 0 ? void 0 : B.signal
            });
            if (!X.ok) {
                if (await ((G = X.body) === null || G === void 0 ? void 0 : G.cancel()), X.status === 401 && this._authProvider) return await this._authThenStart();
                if (X.status === 405) return;
                throw new vBA(X.status, `Failed to open SSE stream: ${X.statusText}`)
            }
            this._handleSseStream(X.body, A, !0)
        } catch (J) {
            throw (Z = this.onerror) === null || Z === void 0 || Z.call(this, J), J
        }
    }
    _getNextReconnectionDelay(A) {
        if (this._serverRetryMs !== void 0) return this._serverRetryMs;
        let Q = this._reconnectionOptions.initialReconnectionDelay,
            B = this._reconnectionOptions.reconnectionDelayGrowFactor,
            G = this._reconnectionOptions.maxReconnectionDelay;
        return Math.min(Q * Math.pow(B, A), G)
    }
    _scheduleReconnection(A, Q = 0) {
        var B;
        let G = this._reconnectionOptions.maxRetries;
        if (Q >= G) {
            (B = this.onerror) === null || B === void 0 || B.call(this, Error(`Maximum reconnection attempts (${G}) exceeded.`));
            return
        }
        let Z = this._getNextReconnectionDelay(Q);
        this._reconnectionTimeout = setTimeout(() => {
            this._startOrAuthSse(A).catch((Y) => {
                var J;
                (J = this.onerror) === null || J === void 0 || J.call(this, Error(`Failed to reconnect SSE stream: ${Y instanceof Error?Y.message:String(Y)}`)), this._scheduleReconnection(A, Q + 1)
            })
        }, Z)
    }
    _handleSseStream(A, Q, B) {
        if (!A) return;
        let {
            onresumptiontoken: G,
            replayMessageId: Z
        } = Q, Y, J = !1, X = !1;
        (async () => {
            var W, K, V, H;
            try {
                let D = A.pipeThrough(new TextDecoderStream).pipeThrough(new l30({
                    onRetry: (z) => {
                        this._serverRetryMs = z
                    }
                })).getReader();
                while (!0) {
                    let {
                        value: z,
                        done: $
                    } = await D.read();
                    if ($) break;
                    if (z.id) Y = z.id, J = !0, G === null || G === void 0 || G(z.id);
                    if (!z.data) continue;
                    if (!z.event || z.event === "message") try {
                        let L = Zk.parse(JSON.parse(z.data));
                        if (CBA(L)) {
                            if (X = !0, Z !== void 0) L.id = Z
                        }(W = this.onmessage) === null || W === void 0 || W.call(this, L)
                    } catch (L) {
                        (K = this.onerror) === null || K === void 0 || K.call(this, L)
                    }
                }
                if ((B || J) && !X && this._abortController && !this._abortController.signal.aborted) this._scheduleReconnection({
                    resumptionToken: Y,
                    onresumptiontoken: G,
                    replayMessageId: Z
                }, 0)
            } catch (D) {
                if ((V = this.onerror) === null || V === void 0 || V.call(this, Error(`SSE stream disconnected: ${D}`)), (B || J) && !X && this._abortController && !this._abortController.signal.aborted) try {
                    this._scheduleReconnection({
                        resumptionToken: Y,
                        onresumptiontoken: G,
                        replayMessageId: Z
                    }, 0)
                } catch (z) {
                    (H = this.onerror) === null || H === void 0 || H.call(this, Error(`Failed to reconnect: ${z instanceof Error?z.message:String(z)}`))
                }
            }
        })()
    }
    async start() {
        if (this._abortController) throw Error("StreamableHTTPClientTransport already started! If using Client class, note that connect() calls start() automatically.");
        this._abortController = new AbortController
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
        var A, Q;
        if (this._reconnectionTimeout) clearTimeout(this._reconnectionTimeout), this._reconnectionTimeout = void 0;
        (A = this._abortController) === null || A === void 0 || A.abort(), (Q = this.onclose) === null || Q === void 0 || Q.call(this)
    }
    async send(A, Q) {
        var B, G, Z, Y, J;
        try {
            let {
                resumptionToken: X,
                onresumptiontoken: I
            } = Q || {};
            if (X) {
                this._startOrAuthSse({
                    resumptionToken: X,
                    replayMessageId: WjA(A) ? A.id : void 0
                }).catch((z) => {
                    var $;
                    return ($ = this.onerror) === null || $ === void 0 ? void 0 : $.call(this, z)
                });
                return
            }
            let W = await this._commonHeaders();
            W.set("content-type", "application/json"), W.set("accept", "application/json, text/event-stream");
            let K = {
                    ...this._requestInit,
                    method: "POST",
                    headers: W,
                    body: JSON.stringify(A),
                    signal: (B = this._abortController) === null || B === void 0 ? void 0 : B.signal
                },
                V = await ((G = this._fetch) !== null && G !== void 0 ? G : fetch)(this._url, K),
                H = V.headers.get("mcp-session-id");
            if (H) this._sessionId = H;
            if (!V.ok) {
                let z = await V.text().catch(() => null);
                if (V.status === 401 && this._authProvider) {
                    if (this._hasCompletedAuthFlow) throw new vBA(401, "Server returned 401 after successful authentication");
                    let {
                        resourceMetadataUrl: $,
                        scope: L
                    } = JWA(V);
                    if (this._resourceMetadataUrl = $, this._scope = L, await NR(this._authProvider, {
                            serverUrl: this._url,
                            resourceMetadataUrl: this._resourceMetadataUrl,
                            scope: this._scope,
                            fetchFn: this._fetchWithInit
                        }) !== "AUTHORIZED") throw new _F;
                    return this._hasCompletedAuthFlow = !0, this.send(A)
                }
                if (V.status === 403 && this._authProvider) {
                    let {
                        resourceMetadataUrl: $,
                        scope: L,
                        error: N
                    } = JWA(V);
                    if (N === "insufficient_scope") {
                        let M = V.headers.get("WWW-Authenticate");
                        if (this._lastUpscopingHeader === M) throw new vBA(403, "Server returned 403 after trying upscoping");
                        if (L) this._scope = L;
                        if ($) this._resourceMetadataUrl = $;
                        if (this._lastUpscopingHeader = M !== null && M !== void 0 ? M : void 0, await NR(this._authProvider, {
                                serverUrl: this._url,
                                resourceMetadataUrl: this._resourceMetadataUrl,
                                scope: this._scope,
                                fetchFn: this._fetch
                            }) !== "AUTHORIZED") throw new _F;
                        return this.send(A)
                    }
                }
                throw new vBA(V.status, `Error POSTing to endpoint: ${z}`)
            }
            if (this._hasCompletedAuthFlow = !1, this._lastUpscopingHeader = void 0, V.status === 202) {
                if (await ((Z = V.body) === null || Z === void 0 ? void 0 : Z.cancel()), acB(A)) this._startOrAuthSse({
                    resumptionToken: void 0
                }).catch((z) => {
                    var $;
                    return ($ = this.onerror) === null || $ === void 0 ? void 0 : $.call(this, z)
                });
                return
            }
            let F = (Array.isArray(A) ? A : [A]).filter((z) => ("method" in z) && ("id" in z) && z.id !== void 0).length > 0,
                E = V.headers.get("content-type");
            if (F)
                if (E === null || E === void 0 ? void 0 : E.includes("text/event-stream")) this._handleSseStream(V.body, {
                    onresumptiontoken: I
                }, !1);
                else if (E === null || E === void 0 ? void 0 : E.includes("application/json")) {
                let z = await V.json(),
                    $ = Array.isArray(z) ? z.map((L) => Zk.parse(L)) : [Zk.parse(z)];
                for (let L of $)(Y = this.onmessage) === null || Y === void 0 || Y.call(this, L)
            } else throw new vBA(-1, `Unexpected content type: ${E}`)
        } catch (X) {
            throw (J = this.onerror) === null || J === void 0 || J.call(this, X), X
        }
    }
    get sessionId() {
        return this._sessionId
    }
    async terminateSession() {
        var A, Q, B, G;
        if (!this._sessionId) return;
        try {
            let Z = await this._commonHeaders(),
                Y = {
                    ...this._requestInit,
                    method: "DELETE",
                    headers: Z,
                    signal: (A = this._abortController) === null || A === void 0 ? void 0 : A.signal
                },
                J = await ((Q = this._fetch) !== null && Q !== void 0 ? Q : fetch)(this._url, Y);
            if (await ((B = J.body) === null || B === void 0 ? void 0 : B.cancel()), !J.ok && J.status !== 405) throw new vBA(J.status, `Failed to terminate session: ${J.statusText}`);
            this._sessionId = void 0
        } catch (Z) {
            throw (G = this.onerror) === null || G === void 0 || G.call(this, Z), Z
        }
    }
    setProtocolVersion(A) {
        this._protocolVersion = A
    }
    get protocolVersion() {
        return this._protocolVersion
    }
    async resumeStream(A, Q) {
        await this._startOrAuthSse({
            resumptionToken: A,
            onresumptiontoken: Q === null || Q === void 0 ? void 0 : Q.onresumptiontoken
        })
    }
}
