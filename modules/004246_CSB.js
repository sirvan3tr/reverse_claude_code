var CSB = U((ESB) => {
    Object.defineProperty(ESB, "__esModule", {
        value: !0
    });
    ESB.DownscopedClient = ESB.EXPIRATION_TIME_OFFSET = ESB.MAX_ACCESS_BOUNDARY_RULES_COUNT = void 0;
    var ZC3 = LA("stream"),
        YC3 = bv(),
        JC3 = Ss1(),
        XC3 = "urn:ietf:params:oauth:grant-type:token-exchange",
        IC3 = "urn:ietf:params:oauth:token-type:access_token",
        WC3 = "urn:ietf:params:oauth:token-type:access_token";
    ESB.MAX_ACCESS_BOUNDARY_RULES_COUNT = 10;
    ESB.EXPIRATION_TIME_OFFSET = 300000;
    class FSB extends YC3.AuthClient {
        constructor(A, Q, B, G) {
            super({
                ...B,
                quotaProjectId: G
            });
            if (this.authClient = A, this.credentialAccessBoundary = Q, Q.accessBoundary.accessBoundaryRules.length === 0) throw Error("At least one access boundary rule needs to be defined.");
            else if (Q.accessBoundary.accessBoundaryRules.length > ESB.MAX_ACCESS_BOUNDARY_RULES_COUNT) throw Error(`The provided access boundary has more than ${ESB.MAX_ACCESS_BOUNDARY_RULES_COUNT} access boundary rules.`);
            for (let Z of Q.accessBoundary.accessBoundaryRules)
                if (Z.availablePermissions.length === 0) throw Error("At least one permission should be defined in access boundary rules.");
            this.stsCredential = new JC3.StsCredentials(`https://sts.${this.universeDomain}/v1/token`), this.cachedDownscopedAccessToken = null
        }
        setCredentials(A) {
            if (!A.expiry_date) throw Error("The access token expiry_date field is missing in the provided credentials.");
            super.setCredentials(A), this.cachedDownscopedAccessToken = A
        }
        async getAccessToken() {
            if (!this.cachedDownscopedAccessToken || this.isExpired(this.cachedDownscopedAccessToken)) await this.refreshAccessTokenAsync();
            return {
                token: this.cachedDownscopedAccessToken.access_token,
                expirationTime: this.cachedDownscopedAccessToken.expiry_date,
                res: this.cachedDownscopedAccessToken.res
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
                        J = Z.config.data instanceof ZC3.Readable;
                    if (!Q && (Y === 401 || Y === 403) && !J && this.forceRefreshOnFailure) return await this.refreshAccessTokenAsync(), await this.requestAsync(A, !0)
                }
                throw G
            }
            return B
        }
        async refreshAccessTokenAsync() {
            var A;
            let Q = (await this.authClient.getAccessToken()).token,
                B = {
                    grantType: XC3,
                    requestedTokenType: IC3,
                    subjectToken: Q,
                    subjectTokenType: WC3
                },
                G = await this.stsCredential.exchangeToken(B, void 0, this.credentialAccessBoundary),
                Z = ((A = this.authClient.credentials) === null || A === void 0 ? void 0 : A.expiry_date) || null,
                Y = G.expires_in ? new Date().getTime() + G.expires_in * 1000 : Z;
            return this.cachedDownscopedAccessToken = {
                access_token: G.access_token,
                expiry_date: Y,
                res: G.res
            }, this.credentials = {}, Object.assign(this.credentials, this.cachedDownscopedAccessToken), delete this.credentials.res, this.emit("tokens", {
                refresh_token: null,
                expiry_date: this.cachedDownscopedAccessToken.expiry_date,
                access_token: this.cachedDownscopedAccessToken.access_token,
                token_type: "Bearer",
                id_token: null
            }), this.cachedDownscopedAccessToken
        }
        isExpired(A) {
            let Q = new Date().getTime();
            return A.expiry_date ? Q >= A.expiry_date - this.eagerRefreshThresholdMillis : !1
        }
    }
    ESB.DownscopedClient = FSB
});
