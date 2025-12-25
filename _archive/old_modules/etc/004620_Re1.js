var Re1 = O(() => {
    jvB();
    Pn();
    Wu();
    hC();
    IXA();
    dN();
    HW();
    wXA = class wXA extends WB1 {
        constructor(A) {
            var Q, B;
            let G = `azsdk-js-identity/${vQ1}`,
                Z = ((Q = A === null || A === void 0 ? void 0 : A.userAgentOptions) === null || Q === void 0 ? void 0 : Q.userAgentPrefix) ? `${A.userAgentOptions.userAgentPrefix} ${G}` : `${G}`,
                Y = pU3(A);
            if (!Y.startsWith("https:")) throw Error("The authorityHost address must use the 'https' protocol.");
            super(Object.assign(Object.assign({
                requestContentType: "application/json; charset=utf-8",
                retryOptions: {
                    maxRetries: 3
                }
            }, A), {
                userAgentOptions: {
                    userAgentPrefix: Z
                },
                baseUri: Y
            }));
            if (this.allowInsecureConnection = !1, this.authorityHost = Y, this.abortControllers = new Map, this.allowLoggingAccountIdentifiers = (B = A === null || A === void 0 ? void 0 : A.loggingOptions) === null || B === void 0 ? void 0 : B.allowLoggingAccountIdentifiers, this.tokenCredentialOptions = Object.assign({}, A), A === null || A === void 0 ? void 0 : A.allowInsecureConnection) this.allowInsecureConnection = A.allowInsecureConnection
        }
        async sendTokenRequest(A) {
            ZR.info(`IdentityClient: sending token request to [${A.url}]`);
            let Q = await this.sendRequest(A);
            if (Q.bodyAsText && (Q.status === 200 || Q.status === 201)) {
                let B = JSON.parse(Q.bodyAsText);
                if (!B.access_token) return null;
                this.logIdentifiers(Q);
                let G = {
                    accessToken: {
                        token: B.access_token,
                        expiresOnTimestamp: SvB(B),
                        refreshAfterTimestamp: xvB(B),
                        tokenType: "Bearer"
                    },
                    refreshToken: B.refresh_token
                };
                return ZR.info(`IdentityClient: [${A.url}] token acquired, expires on ${G.accessToken.expiresOnTimestamp}`), G
            } else {
                let B = new GMA(Q.status, Q.bodyAsText);
                throw ZR.warning(`IdentityClient: authentication error. HTTP status: ${Q.status}, ${B.errorResponse.errorDescription}`), B
            }
        }
        async refreshAccessToken(A, Q, B, G, Z, Y = {}) {
            if (G === void 0) return null;
            ZR.info(`IdentityClient: refreshing access token with client ID: ${Q}, scopes: ${B} started`);
            let J = {
                grant_type: "refresh_token",
                client_id: Q,
                refresh_token: G,
                scope: B
            };
            if (Z !== void 0) J.client_secret = Z;
            let X = new URLSearchParams(J);
            return iJ.withSpan("IdentityClient.refreshAccessToken", Y, async (I) => {
                try {
                    let W = TvB(A),
                        K = gT({
                            url: `${this.authorityHost}/${A}/${W}`,
                            method: "POST",
                            body: X.toString(),
                            abortSignal: Y.abortSignal,
                            headers: s0A({
                                Accept: "application/json",
                                "Content-Type": "application/x-www-form-urlencoded"
                            }),
                            tracingOptions: I.tracingOptions
                        }),
                        V = await this.sendTokenRequest(K);
                    return ZR.info(`IdentityClient: refreshed token for client ID: ${Q}`), V
                } catch (W) {
                    if (W.name === Rt1 && W.errorResponse.error === "interaction_required") return ZR.info(`IdentityClient: interaction required for client ID: ${Q}`), null;
                    else throw ZR.warning(`IdentityClient: failed refreshing token for client ID: ${Q}: ${W}`), W
                }
            })
        }
        generateAbortSignal(A) {
            let Q = new AbortController,
                B = this.abortControllers.get(A) || [];
            B.push(Q), this.abortControllers.set(A, B);
            let G = Q.signal.onabort;
            return Q.signal.onabort = (...Z) => {
                if (this.abortControllers.set(A, void 0), G) G.apply(Q.signal, Z)
            }, Q.signal
        }
        abortRequests(A) {
            let Q = A || qMA,
                B = [...this.abortControllers.get(Q) || [], ...this.abortControllers.get(qMA) || []];
            if (!B.length) return;
            for (let G of B) G.abort();
            this.abortControllers.set(Q, void 0)
        }
        getCorrelationId(A) {
            var Q;
            let B = (Q = A === null || A === void 0 ? void 0 : A.body) === null || Q === void 0 ? void 0 : Q.split("&").map((G) => G.split("=")).find(([G]) => G === "client-request-id");
            return B && B.length ? B[1] || qMA : qMA
        }
        async sendGetRequestAsync(A, Q) {
            let B = gT({
                    url: A,
                    method: "GET",
                    body: Q === null || Q === void 0 ? void 0 : Q.body,
                    allowInsecureConnection: this.allowInsecureConnection,
                    headers: s0A(Q === null || Q === void 0 ? void 0 : Q.headers),
                    abortSignal: this.generateAbortSignal(qMA)
                }),
                G = await this.sendRequest(B);
            return this.logIdentifiers(G), {
                body: G.bodyAsText ? JSON.parse(G.bodyAsText) : void 0,
                headers: G.headers.toJSON(),
                status: G.status
            }
        }
        async sendPostRequestAsync(A, Q) {
            let B = gT({
                    url: A,
                    method: "POST",
                    body: Q === null || Q === void 0 ? void 0 : Q.body,
                    headers: s0A(Q === null || Q === void 0 ? void 0 : Q.headers),
                    allowInsecureConnection: this.allowInsecureConnection,
                    abortSignal: this.generateAbortSignal(this.getCorrelationId(Q))
                }),
                G = await this.sendRequest(B);
            return this.logIdentifiers(G), {
                body: G.bodyAsText ? JSON.parse(G.bodyAsText) : void 0,
                headers: G.headers.toJSON(),
                status: G.status
            }
        }
        getTokenCredentialOptions() {
            return this.tokenCredentialOptions
        }
        logIdentifiers(A) {
            if (!this.allowLoggingAccountIdentifiers || !A.bodyAsText) return;
            let Q = "No User Principal Name available";
            try {
                let G = (A.parsedBody || JSON.parse(A.bodyAsText)).access_token;
                if (!G) return;
                let Z = G.split(".")[1],
                    {
                        appid: Y,
                        upn: J,
                        tid: X,
                        oid: I
                    } = JSON.parse(Buffer.from(Z, "base64").toString("utf8"));
                ZR.info(`[Authenticated account] Client ID: ${Y}. Tenant ID: ${X}. User Principal Name: ${J||Q}. Object ID (user): ${I}`)
            } catch (B) {
                ZR.warning("allowLoggingAccountIdentifiers was set, but we couldn't log the account information. Error:", B.message)
            }
        }
    }
});
