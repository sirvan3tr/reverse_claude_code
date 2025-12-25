var GSB = U((QSB) => {
    Object.defineProperty(QSB, "__esModule", {
        value: !0
    });
    QSB.ExternalAccountAuthorizedUserClient = QSB.EXTERNAL_ACCOUNT_AUTHORIZED_USER_TYPE = void 0;
    var cz3 = bv(),
        ePB = Ts1(),
        lz3 = TT(),
        iz3 = LA("stream"),
        nz3 = Mn();
    QSB.EXTERNAL_ACCOUNT_AUTHORIZED_USER_TYPE = "external_account_authorized_user";
    var az3 = "https://sts.{universeDomain}/v1/oauthtoken";
    class Yt1 extends ePB.OAuthClientAuthHandler {
        constructor(A, Q, B) {
            super(B);
            this.url = A, this.transporter = Q
        }
        async refreshToken(A, Q) {
            let B = new URLSearchParams({
                    grant_type: "refresh_token",
                    refresh_token: A
                }),
                G = {
                    "Content-Type": "application/x-www-form-urlencoded",
                    ...Q
                },
                Z = {
                    ...Yt1.RETRY_CONFIG,
                    url: this.url,
                    method: "POST",
                    headers: G,
                    data: B.toString(),
                    responseType: "json"
                };
            this.applyClientAuthenticationOptions(Z);
            try {
                let Y = await this.transporter.request(Z),
                    J = Y.data;
                return J.res = Y, J
            } catch (Y) {
                if (Y instanceof lz3.GaxiosError && Y.response) throw (0, ePB.getErrorFromOAuthErrorResponse)(Y.response.data, Y);
                throw Y
            }
        }
    }
    class ASB extends cz3.AuthClient {
        constructor(A, Q) {
            var B;
            super({
                ...A,
                ...Q
            });
            if (A.universe_domain) this.universeDomain = A.universe_domain;
            this.refreshToken = A.refresh_token;
            let G = {
                confidentialClientType: "basic",
                clientId: A.client_id,
                clientSecret: A.client_secret
            };
            if (this.externalAccountAuthorizedUserHandler = new Yt1((B = A.token_url) !== null && B !== void 0 ? B : az3.replace("{universeDomain}", this.universeDomain), this.transporter, G), this.cachedAccessToken = null, this.quotaProjectId = A.quota_project_id, typeof(Q === null || Q === void 0 ? void 0 : Q.eagerRefreshThresholdMillis) !== "number") this.eagerRefreshThresholdMillis = nz3.EXPIRATION_TIME_OFFSET;
            else this.eagerRefreshThresholdMillis = Q.eagerRefreshThresholdMillis;
            this.forceRefreshOnFailure = !!(Q === null || Q === void 0 ? void 0 : Q.forceRefreshOnFailure)
        }
        async getAccessToken() {
            if (!this.cachedAccessToken || this.isExpired(this.cachedAccessToken)) await this.refreshAccessTokenAsync();
            return {
                token: this.cachedAccessToken.access_token,
                res: this.cachedAccessToken.res
            }
        }
        async getRequestHeaders() {
            let Q = {
                Authorization: `Bearer ${(await this.getAccessToken()).token}`
            };
            return this.addSharedMetadataHeaders(Q)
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
                let G = await this.getRequestHeaders();
                if (A.headers = A.headers || {}, G && G["x-goog-user-project"]) A.headers["x-goog-user-project"] = G["x-goog-user-project"];
                if (G && G.Authorization) A.headers.Authorization = G.Authorization;
                B = await this.transporter.request(A)
            } catch (G) {
                let Z = G.response;
                if (Z) {
                    let Y = Z.status,
                        J = Z.config.data instanceof iz3.Readable;
                    if (!Q && (Y === 401 || Y === 403) && !J && this.forceRefreshOnFailure) return await this.refreshAccessTokenAsync(), await this.requestAsync(A, !0)
                }
                throw G
            }
            return B
        }
        async refreshAccessTokenAsync() {
            let A = await this.externalAccountAuthorizedUserHandler.refreshToken(this.refreshToken);
            if (this.cachedAccessToken = {
                    access_token: A.access_token,
                    expiry_date: new Date().getTime() + A.expires_in * 1000,
                    res: A.res
                }, A.refresh_token !== void 0) this.refreshToken = A.refresh_token;
            return this.cachedAccessToken
        }
        isExpired(A) {
            let Q = new Date().getTime();
            return A.expiry_date ? Q >= A.expiry_date - this.eagerRefreshThresholdMillis : !1
        }
    }
    QSB.ExternalAccountAuthorizedUserClient = ASB
});
