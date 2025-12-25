var js1 = U((ZPB) => {
    Object.defineProperty(ZPB, "__esModule", {
        value: !0
    });
    ZPB.Impersonated = ZPB.IMPERSONATED_ACCOUNT_TYPE = void 0;
    var GPB = i0A(),
        lE3 = TT(),
        iE3 = Ln();
    ZPB.IMPERSONATED_ACCOUNT_TYPE = "impersonated_service_account";
    class rOA extends GPB.OAuth2Client {
        constructor(A = {}) {
            var Q, B, G, Z, Y, J;
            super(A);
            if (this.credentials = {
                    expiry_date: 1,
                    refresh_token: "impersonated-placeholder"
                }, this.sourceClient = (Q = A.sourceClient) !== null && Q !== void 0 ? Q : new GPB.OAuth2Client, this.targetPrincipal = (B = A.targetPrincipal) !== null && B !== void 0 ? B : "", this.delegates = (G = A.delegates) !== null && G !== void 0 ? G : [], this.targetScopes = (Z = A.targetScopes) !== null && Z !== void 0 ? Z : [], this.lifetime = (Y = A.lifetime) !== null && Y !== void 0 ? Y : 3600, !(0, iE3.originalOrCamelOptions)(A).get("universe_domain")) this.universeDomain = this.sourceClient.universeDomain;
            else if (this.sourceClient.universeDomain !== this.universeDomain) throw RangeError(`Universe domain ${this.sourceClient.universeDomain} in source credentials does not match ${this.universeDomain} universe domain set for impersonated credentials.`);
            this.endpoint = (J = A.endpoint) !== null && J !== void 0 ? J : `https://iamcredentials.${this.universeDomain}`
        }
        async sign(A) {
            await this.sourceClient.getAccessToken();
            let Q = `projects/-/serviceAccounts/${this.targetPrincipal}`,
                B = `${this.endpoint}/v1/${Q}:signBlob`,
                G = {
                    delegates: this.delegates,
                    payload: Buffer.from(A).toString("base64")
                };
            return (await this.sourceClient.request({
                ...rOA.RETRY_CONFIG,
                url: B,
                data: G,
                method: "POST"
            })).data
        }
        getTargetPrincipal() {
            return this.targetPrincipal
        }
        async refreshToken() {
            var A, Q, B, G, Z, Y;
            try {
                await this.sourceClient.getAccessToken();
                let J = "projects/-/serviceAccounts/" + this.targetPrincipal,
                    X = `${this.endpoint}/v1/${J}:generateAccessToken`,
                    I = {
                        delegates: this.delegates,
                        scope: this.targetScopes,
                        lifetime: this.lifetime + "s"
                    },
                    W = await this.sourceClient.request({
                        ...rOA.RETRY_CONFIG,
                        url: X,
                        data: I,
                        method: "POST"
                    }),
                    K = W.data;
                return this.credentials.access_token = K.accessToken, this.credentials.expiry_date = Date.parse(K.expireTime), {
                    tokens: this.credentials,
                    res: W
                }
            } catch (J) {
                if (!(J instanceof Error)) throw J;
                let X = 0,
                    I = "";
                if (J instanceof lE3.GaxiosError) X = (B = (Q = (A = J === null || J === void 0 ? void 0 : J.response) === null || A === void 0 ? void 0 : A.data) === null || Q === void 0 ? void 0 : Q.error) === null || B === void 0 ? void 0 : B.status, I = (Y = (Z = (G = J === null || J === void 0 ? void 0 : J.response) === null || G === void 0 ? void 0 : G.data) === null || Z === void 0 ? void 0 : Z.error) === null || Y === void 0 ? void 0 : Y.message;
                if (X && I) throw J.message = `${X}: unable to impersonate: ${I}`, J;
                else throw J.message = `unable to impersonate: ${J}`, J
            }
        }
        async fetchIdToken(A, Q) {
            var B, G;
            await this.sourceClient.getAccessToken();
            let Z = `projects/-/serviceAccounts/${this.targetPrincipal}`,
                Y = `${this.endpoint}/v1/${Z}:generateIdToken`,
                J = {
                    delegates: this.delegates,
                    audience: A,
                    includeEmail: (B = Q === null || Q === void 0 ? void 0 : Q.includeEmail) !== null && B !== void 0 ? B : !0,
                    useEmailAzp: (G = Q === null || Q === void 0 ? void 0 : Q.includeEmail) !== null && G !== void 0 ? G : !0
                };
            return (await this.sourceClient.request({
                ...rOA.RETRY_CONFIG,
                url: Y,
                data: J,
                method: "POST"
            })).data.token
        }
    }
    ZPB.Impersonated = rOA
});
