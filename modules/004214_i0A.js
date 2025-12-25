var i0A = U((ejB) => {
    Object.defineProperty(ejB, "__esModule", {
        value: !0
    });
    ejB.OAuth2Client = ejB.ClientAuthentication = ejB.CertificateFormat = ejB.CodeChallengeMethod = void 0;
    var jF3 = TT(),
        Ys1 = LA("querystring"),
        TF3 = LA("stream"),
        PF3 = CQ1(),
        Js1 = nJA(),
        SF3 = bv(),
        xF3 = Zs1(),
        tjB;
    (function(A) {
        A.Plain = "plain", A.S256 = "S256"
    })(tjB || (ejB.CodeChallengeMethod = tjB = {}));
    var Bu;
    (function(A) {
        A.PEM = "PEM", A.JWK = "JWK"
    })(Bu || (ejB.CertificateFormat = Bu = {}));
    var lOA;
    (function(A) {
        A.ClientSecretPost = "ClientSecretPost", A.ClientSecretBasic = "ClientSecretBasic", A.None = "None"
    })(lOA || (ejB.ClientAuthentication = lOA = {}));
    class fC extends SF3.AuthClient {
        constructor(A, Q, B) {
            let G = A && typeof A === "object" ? A : {
                clientId: A,
                clientSecret: Q,
                redirectUri: B
            };
            super(G);
            this.certificateCache = {}, this.certificateExpiry = null, this.certificateCacheFormat = Bu.PEM, this.refreshTokenPromises = new Map, this._clientId = G.clientId, this._clientSecret = G.clientSecret, this.redirectUri = G.redirectUri, this.endpoints = {
                tokenInfoUrl: "https://oauth2.googleapis.com/tokeninfo",
                oauth2AuthBaseUrl: "https://accounts.google.com/o/oauth2/v2/auth",
                oauth2TokenUrl: "https://oauth2.googleapis.com/token",
                oauth2RevokeUrl: "https://oauth2.googleapis.com/revoke",
                oauth2FederatedSignonPemCertsUrl: "https://www.googleapis.com/oauth2/v1/certs",
                oauth2FederatedSignonJwkCertsUrl: "https://www.googleapis.com/oauth2/v3/certs",
                oauth2IapPublicKeyUrl: "https://www.gstatic.com/iap/verify/public_key",
                ...G.endpoints
            }, this.clientAuthentication = G.clientAuthentication || lOA.ClientSecretPost, this.issuers = G.issuers || ["accounts.google.com", "https://accounts.google.com", this.universeDomain]
        }
        generateAuthUrl(A = {}) {
            if (A.code_challenge_method && !A.code_challenge) throw Error("If a code_challenge_method is provided, code_challenge must be included.");
            if (A.response_type = A.response_type || "code", A.client_id = A.client_id || this._clientId, A.redirect_uri = A.redirect_uri || this.redirectUri, Array.isArray(A.scope)) A.scope = A.scope.join(" ");
            return this.endpoints.oauth2AuthBaseUrl.toString() + "?" + Ys1.stringify(A)
        }
        generateCodeVerifier() {
            throw Error("generateCodeVerifier is removed, please use generateCodeVerifierAsync instead.")
        }
        async generateCodeVerifierAsync() {
            let A = (0, Js1.createCrypto)(),
                B = A.randomBytesBase64(96).replace(/\+/g, "~").replace(/=/g, "_").replace(/\//g, "-"),
                Z = (await A.sha256DigestBase64(B)).split("=")[0].replace(/\+/g, "-").replace(/\//g, "_");
            return {
                codeVerifier: B,
                codeChallenge: Z
            }
        }
        getToken(A, Q) {
            let B = typeof A === "string" ? {
                code: A
            } : A;
            if (Q) this.getTokenAsync(B).then((G) => Q(null, G.tokens, G.res), (G) => Q(G, null, G.response));
            else return this.getTokenAsync(B)
        }
        async getTokenAsync(A) {
            let Q = this.endpoints.oauth2TokenUrl.toString(),
                B = {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                G = {
                    client_id: A.client_id || this._clientId,
                    code_verifier: A.codeVerifier,
                    code: A.code,
                    grant_type: "authorization_code",
                    redirect_uri: A.redirect_uri || this.redirectUri
                };
            if (this.clientAuthentication === lOA.ClientSecretBasic) {
                let J = Buffer.from(`${this._clientId}:${this._clientSecret}`);
                B.Authorization = `Basic ${J.toString("base64")}`
            }
            if (this.clientAuthentication === lOA.ClientSecretPost) G.client_secret = this._clientSecret;
            let Z = await this.transporter.request({
                    ...fC.RETRY_CONFIG,
                    method: "POST",
                    url: Q,
                    data: Ys1.stringify(G),
                    headers: B
                }),
                Y = Z.data;
            if (Z.data && Z.data.expires_in) Y.expiry_date = new Date().getTime() + Z.data.expires_in * 1000, delete Y.expires_in;
            return this.emit("tokens", Y), {
                tokens: Y,
                res: Z
            }
        }
        async refreshToken(A) {
            if (!A) return this.refreshTokenNoCache(A);
            if (this.refreshTokenPromises.has(A)) return this.refreshTokenPromises.get(A);
            let Q = this.refreshTokenNoCache(A).then((B) => {
                return this.refreshTokenPromises.delete(A), B
            }, (B) => {
                throw this.refreshTokenPromises.delete(A), B
            });
            return this.refreshTokenPromises.set(A, Q), Q
        }
        async refreshTokenNoCache(A) {
            var Q;
            if (!A) throw Error("No refresh token is set.");
            let B = this.endpoints.oauth2TokenUrl.toString(),
                G = {
                    refresh_token: A,
                    client_id: this._clientId,
                    client_secret: this._clientSecret,
                    grant_type: "refresh_token"
                },
                Z;
            try {
                Z = await this.transporter.request({
                    ...fC.RETRY_CONFIG,
                    method: "POST",
                    url: B,
                    data: Ys1.stringify(G),
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    }
                })
            } catch (J) {
                if (J instanceof jF3.GaxiosError && J.message === "invalid_grant" && ((Q = J.response) === null || Q === void 0 ? void 0 : Q.data) && /ReAuth/i.test(J.response.data.error_description)) J.message = JSON.stringify(J.response.data);
                throw J
            }
            let Y = Z.data;
            if (Z.data && Z.data.expires_in) Y.expiry_date = new Date().getTime() + Z.data.expires_in * 1000, delete Y.expires_in;
            return this.emit("tokens", Y), {
                tokens: Y,
                res: Z
            }
        }
        refreshAccessToken(A) {
            if (A) this.refreshAccessTokenAsync().then((Q) => A(null, Q.credentials, Q.res), A);
            else return this.refreshAccessTokenAsync()
        }
        async refreshAccessTokenAsync() {
            let A = await this.refreshToken(this.credentials.refresh_token),
                Q = A.tokens;
            return Q.refresh_token = this.credentials.refresh_token, this.credentials = Q, {
                credentials: this.credentials,
                res: A.res
            }
        }
        getAccessToken(A) {
            if (A) this.getAccessTokenAsync().then((Q) => A(null, Q.token, Q.res), A);
            else return this.getAccessTokenAsync()
        }
        async getAccessTokenAsync() {
            if (!this.credentials.access_token || this.isTokenExpiring()) {
                if (!this.credentials.refresh_token)
                    if (this.refreshHandler) {
                        let B = await this.processAndValidateRefreshHandler();
                        if (B === null || B === void 0 ? void 0 : B.access_token) return this.setCredentials(B), {
                            token: this.credentials.access_token
                        }
                    } else throw Error("No refresh token or refresh handler callback is set.");
                let Q = await this.refreshAccessTokenAsync();
                if (!Q.credentials || Q.credentials && !Q.credentials.access_token) throw Error("Could not refresh access token.");
                return {
                    token: Q.credentials.access_token,
                    res: Q.res
                }
            } else return {
                token: this.credentials.access_token
            }
        }
        async getRequestHeaders(A) {
            return (await this.getRequestMetadataAsync(A)).headers
        }
        async getRequestMetadataAsync(A) {
            let Q = this.credentials;
            if (!Q.access_token && !Q.refresh_token && !this.apiKey && !this.refreshHandler) throw Error("No access, refresh token, API key or refresh handler callback is set.");
            if (Q.access_token && !this.isTokenExpiring()) {
                Q.token_type = Q.token_type || "Bearer";
                let J = {
                    Authorization: Q.token_type + " " + Q.access_token
                };
                return {
                    headers: this.addSharedMetadataHeaders(J)
                }
            }
            if (this.refreshHandler) {
                let J = await this.processAndValidateRefreshHandler();
                if (J === null || J === void 0 ? void 0 : J.access_token) {
                    this.setCredentials(J);
                    let X = {
                        Authorization: "Bearer " + this.credentials.access_token
                    };
                    return {
                        headers: this.addSharedMetadataHeaders(X)
                    }
                }
            }
            if (this.apiKey) return {
                headers: {
                    "X-Goog-Api-Key": this.apiKey
                }
            };
            let B = null,
                G = null;
            try {
                B = await this.refreshToken(Q.refresh_token), G = B.tokens
            } catch (J) {
                let X = J;
                if (X.response && (X.response.status === 403 || X.response.status === 404)) X.message = `Could not refresh access token: ${X.message}`;
                throw X
            }
            let Z = this.credentials;
            Z.token_type = Z.token_type || "Bearer", G.refresh_token = Z.refresh_token, this.credentials = G;
            let Y = {
                Authorization: Z.token_type + " " + G.access_token
            };
            return {
                headers: this.addSharedMetadataHeaders(Y),
                res: B.res
            }
        }
        static getRevokeTokenUrl(A) {
            return new fC().getRevokeTokenURL(A).toString()
        }
        getRevokeTokenURL(A) {
            let Q = new URL(this.endpoints.oauth2RevokeUrl);
            return Q.searchParams.append("token", A), Q
        }
        revokeToken(A, Q) {
            let B = {
                ...fC.RETRY_CONFIG,
                url: this.getRevokeTokenURL(A).toString(),
                method: "POST"
            };
            if (Q) this.transporter.request(B).then((G) => Q(null, G), Q);
            else return this.transporter.request(B)
        }
        revokeCredentials(A) {
            if (A) this.revokeCredentialsAsync().then((Q) => A(null, Q), A);
            else return this.revokeCredentialsAsync()
        }
        async revokeCredentialsAsync() {
            let A = this.credentials.access_token;
            if (this.credentials = {}, A) return this.revokeToken(A);
            else throw Error("No access token to revoke.")
        }
        request(A, Q) {
            if (Q) this.requestAsync(A).then((B) => Q(null, B), (B) => {
                return Q(B, B.response)
            });
            else return this.requestAsync(A)
        }
        async requestAsync(A, Q = !1) {
            let B;
            try {
                let G = await this.getRequestMetadataAsync(A.url);
                if (A.headers = A.headers || {}, G.headers && G.headers["x-goog-user-project"]) A.headers["x-goog-user-project"] = G.headers["x-goog-user-project"];
                if (G.headers && G.headers.Authorization) A.headers.Authorization = G.headers.Authorization;
                if (this.apiKey) A.headers["X-Goog-Api-Key"] = this.apiKey;
                B = await this.transporter.request(A)
            } catch (G) {
                let Z = G.response;
                if (Z) {
                    let Y = Z.status,
                        J = this.credentials && this.credentials.access_token && this.credentials.refresh_token && (!this.credentials.expiry_date || this.forceRefreshOnFailure),
                        X = this.credentials && this.credentials.access_token && !this.credentials.refresh_token && (!this.credentials.expiry_date || this.forceRefreshOnFailure) && this.refreshHandler,
                        I = Z.config.data instanceof TF3.Readable,
                        W = Y === 401 || Y === 403;
                    if (!Q && W && !I && J) return await this.refreshAccessTokenAsync(), this.requestAsync(A, !0);
                    else if (!Q && W && !I && X) {
                        let K = await this.processAndValidateRefreshHandler();
                        if (K === null || K === void 0 ? void 0 : K.access_token) this.setCredentials(K);
                        return this.requestAsync(A, !0)
                    }
                }
                throw G
            }
            return B
        }
        verifyIdToken(A, Q) {
            if (Q && typeof Q !== "function") throw Error("This method accepts an options object as the first parameter, which includes the idToken, audience, and maxExpiry.");
            if (Q) this.verifyIdTokenAsync(A).then((B) => Q(null, B), Q);
            else return this.verifyIdTokenAsync(A)
        }
        async verifyIdTokenAsync(A) {
            if (!A.idToken) throw Error("The verifyIdToken method requires an ID Token");
            let Q = await this.getFederatedSignonCertsAsync();
            return await this.verifySignedJwtWithCertsAsync(A.idToken, Q.certs, A.audience, this.issuers, A.maxExpiry)
        }
        async getTokenInfo(A) {
            let {
                data: Q
            } = await this.transporter.request({
                ...fC.RETRY_CONFIG,
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    Authorization: `Bearer ${A}`
                },
                url: this.endpoints.tokenInfoUrl.toString()
            }), B = Object.assign({
                expiry_date: new Date().getTime() + Q.expires_in * 1000,
                scopes: Q.scope.split(" ")
            }, Q);
            return delete B.expires_in, delete B.scope, B
        }
        getFederatedSignonCerts(A) {
            if (A) this.getFederatedSignonCertsAsync().then((Q) => A(null, Q.certs, Q.res), A);
            else return this.getFederatedSignonCertsAsync()
        }
        async getFederatedSignonCertsAsync() {
            let A = new Date().getTime(),
                Q = (0, Js1.hasBrowserCrypto)() ? Bu.JWK : Bu.PEM;
            if (this.certificateExpiry && A < this.certificateExpiry.getTime() && this.certificateCacheFormat === Q) return {
                certs: this.certificateCache,
                format: Q
            };
            let B, G;
            switch (Q) {
                case Bu.PEM:
                    G = this.endpoints.oauth2FederatedSignonPemCertsUrl.toString();
                    break;
                case Bu.JWK:
                    G = this.endpoints.oauth2FederatedSignonJwkCertsUrl.toString();
                    break;
                default:
                    throw Error(`Unsupported certificate format ${Q}`)
            }
            try {
                B = await this.transporter.request({
                    ...fC.RETRY_CONFIG,
                    url: G
                })
            } catch (I) {
                if (I instanceof Error) I.message = `Failed to retrieve verification certificates: ${I.message}`;
                throw I
            }
            let Z = B ? B.headers["cache-control"] : void 0,
                Y = -1;
            if (Z) {
                let W = new RegExp("max-age=([0-9]*)").exec(Z);
                if (W && W.length === 2) Y = Number(W[1]) * 1000
            }
            let J = {};
            switch (Q) {
                case Bu.PEM:
                    J = B.data;
                    break;
                case Bu.JWK:
                    for (let I of B.data.keys) J[I.kid] = I;
                    break;
                default:
                    throw Error(`Unsupported certificate format ${Q}`)
            }
            let X = new Date;
            return this.certificateExpiry = Y === -1 ? null : new Date(X.getTime() + Y), this.certificateCache = J, this.certificateCacheFormat = Q, {
                certs: J,
                format: Q,
                res: B
            }
        }
        getIapPublicKeys(A) {
            if (A) this.getIapPublicKeysAsync().then((Q) => A(null, Q.pubkeys, Q.res), A);
            else return this.getIapPublicKeysAsync()
        }
        async getIapPublicKeysAsync() {
            let A, Q = this.endpoints.oauth2IapPublicKeyUrl.toString();
            try {
                A = await this.transporter.request({
                    ...fC.RETRY_CONFIG,
                    url: Q
                })
            } catch (B) {
                if (B instanceof Error) B.message = `Failed to retrieve verification certificates: ${B.message}`;
                throw B
            }
            return {
                pubkeys: A.data,
                res: A
            }
        }
        verifySignedJwtWithCerts() {
            throw Error("verifySignedJwtWithCerts is removed, please use verifySignedJwtWithCertsAsync instead.")
        }
        async verifySignedJwtWithCertsAsync(A, Q, B, G, Z) {
            let Y = (0, Js1.createCrypto)();
            if (!Z) Z = fC.DEFAULT_MAX_TOKEN_LIFETIME_SECS_;
            let J = A.split(".");
            if (J.length !== 3) throw Error("Wrong number of segments in token: " + A);
            let X = J[0] + "." + J[1],
                I = J[2],
                W, K;
            try {
                W = JSON.parse(Y.decodeBase64StringUtf8(J[0]))
            } catch (L) {
                if (L instanceof Error) L.message = `Can't parse token envelope: ${J[0]}': ${L.message}`;
                throw L
            }
            if (!W) throw Error("Can't parse token envelope: " + J[0]);
            try {
                K = JSON.parse(Y.decodeBase64StringUtf8(J[1]))
            } catch (L) {
                if (L instanceof Error) L.message = `Can't parse token payload '${J[0]}`;
                throw L
            }
            if (!K) throw Error("Can't parse token payload: " + J[1]);
            if (!Object.prototype.hasOwnProperty.call(Q, W.kid)) throw Error("No pem found for envelope: " + JSON.stringify(W));
            let V = Q[W.kid];
            if (W.alg === "ES256") I = PF3.joseToDer(I, "ES256").toString("base64");
            if (!await Y.verify(V, X, I)) throw Error("Invalid token signature: " + A);
            if (!K.iat) throw Error("No issue time in token: " + JSON.stringify(K));
            if (!K.exp) throw Error("No expiration time in token: " + JSON.stringify(K));
            let D = Number(K.iat);
            if (isNaN(D)) throw Error("iat field using invalid format");
            let F = Number(K.exp);
            if (isNaN(F)) throw Error("exp field using invalid format");
            let E = new Date().getTime() / 1000;
            if (F >= E + Z) throw Error("Expiration time too far in future: " + JSON.stringify(K));
            let z = D - fC.CLOCK_SKEW_SECS_,
                $ = F + fC.CLOCK_SKEW_SECS_;
            if (E < z) throw Error("Token used too early, " + E + " < " + z + ": " + JSON.stringify(K));
            if (E > $) throw Error("Token used too late, " + E + " > " + $ + ": " + JSON.stringify(K));
            if (G && G.indexOf(K.iss) < 0) throw Error("Invalid issuer, expected one of [" + G + "], but got " + K.iss);
            if (typeof B < "u" && B !== null) {
                let L = K.aud,
                    N = !1;
                if (B.constructor === Array) N = B.indexOf(L) > -1;
                else N = L === B;
                if (!N) throw Error("Wrong recipient, payload audience != requiredAudience")
            }
            return new xF3.LoginTicket(W, K)
        }
        async processAndValidateRefreshHandler() {
            if (this.refreshHandler) {
                let A = await this.refreshHandler();
                if (!A.access_token) throw Error("No access token is returned by the refreshHandler callback.");
                return A
            }
            return
        }
        isTokenExpiring() {
            let A = this.credentials.expiry_date;
            return A ? A <= new Date().getTime() + this.eagerRefreshThresholdMillis : !1
        }
    }
    ejB.OAuth2Client = fC;
    fC.GOOGLE_TOKEN_INFO_URL = "https://oauth2.googleapis.com/tokeninfo";
    fC.CLOCK_SKEW_SECS_ = 300;
    fC.DEFAULT_MAX_TOKEN_LIFETIME_SECS_ = 86400
});
