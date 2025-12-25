var Rs1 = U((eTB) => {
    Object.defineProperty(eTB, "__esModule", {
        value: !0
    });
    eTB.JWT = void 0;
    var tTB = aTB(),
        uE3 = Os1(),
        mE3 = i0A(),
        LQ1 = bv();
    class Ms1 extends mE3.OAuth2Client {
        constructor(A, Q, B, G, Z, Y) {
            let J = A && typeof A === "object" ? A : {
                email: A,
                keyFile: Q,
                key: B,
                keyId: Y,
                scopes: G,
                subject: Z
            };
            super(J);
            this.email = J.email, this.keyFile = J.keyFile, this.key = J.key, this.keyId = J.keyId, this.scopes = J.scopes, this.subject = J.subject, this.additionalClaims = J.additionalClaims, this.credentials = {
                refresh_token: "jwt-placeholder",
                expiry_date: 1
            }
        }
        createScoped(A) {
            let Q = new Ms1(this);
            return Q.scopes = A, Q
        }
        async getRequestMetadataAsync(A) {
            A = this.defaultServicePath ? `https://${this.defaultServicePath}/` : A;
            let Q = !this.hasUserScopes() && A || this.useJWTAccessWithScope && this.hasAnyScopes() || this.universeDomain !== LQ1.DEFAULT_UNIVERSE;
            if (this.subject && this.universeDomain !== LQ1.DEFAULT_UNIVERSE) throw RangeError(`Service Account user is configured for the credential. Domain-wide delegation is not supported in universes other than ${LQ1.DEFAULT_UNIVERSE}`);
            if (!this.apiKey && Q)
                if (this.additionalClaims && this.additionalClaims.target_audience) {
                    let {
                        tokens: B
                    } = await this.refreshToken();
                    return {
                        headers: this.addSharedMetadataHeaders({
                            Authorization: `Bearer ${B.id_token}`
                        })
                    }
                } else {
                    if (!this.access) this.access = new uE3.JWTAccess(this.email, this.key, this.keyId, this.eagerRefreshThresholdMillis);
                    let B;
                    if (this.hasUserScopes()) B = this.scopes;
                    else if (!A) B = this.defaultScopes;
                    let G = this.useJWTAccessWithScope || this.universeDomain !== LQ1.DEFAULT_UNIVERSE,
                        Z = await this.access.getRequestHeaders(A !== null && A !== void 0 ? A : void 0, this.additionalClaims, G ? B : void 0);
                    return {
                        headers: this.addSharedMetadataHeaders(Z)
                    }
                }
            else if (this.hasAnyScopes() || this.apiKey) return super.getRequestMetadataAsync(A);
            else return {
                headers: {}
            }
        }
        async fetchIdToken(A) {
            let Q = new tTB.GoogleToken({
                iss: this.email,
                sub: this.subject,
                scope: this.scopes || this.defaultScopes,
                keyFile: this.keyFile,
                key: this.key,
                additionalClaims: {
                    target_audience: A
                },
                transporter: this.transporter
            });
            if (await Q.getToken({
                    forceRefresh: !0
                }), !Q.idToken) throw Error("Unknown error: Failed to fetch ID token");
            return Q.idToken
        }
        hasUserScopes() {
            if (!this.scopes) return !1;
            return this.scopes.length > 0
        }
        hasAnyScopes() {
            if (this.scopes && this.scopes.length > 0) return !0;
            if (this.defaultScopes && this.defaultScopes.length > 0) return !0;
            return !1
        }
        authorize(A) {
            if (A) this.authorizeAsync().then((Q) => A(null, Q), A);
            else return this.authorizeAsync()
        }
        async authorizeAsync() {
            let A = await this.refreshToken();
            if (!A) throw Error("No result returned");
            return this.credentials = A.tokens, this.credentials.refresh_token = "jwt-placeholder", this.key = this.gtoken.key, this.email = this.gtoken.iss, A.tokens
        }
        async refreshTokenNoCache(A) {
            let Q = this.createGToken(),
                G = {
                    access_token: (await Q.getToken({
                        forceRefresh: this.isTokenExpiring()
                    })).access_token,
                    token_type: "Bearer",
                    expiry_date: Q.expiresAt,
                    id_token: Q.idToken
                };
            return this.emit("tokens", G), {
                res: null,
                tokens: G
            }
        }
        createGToken() {
            if (!this.gtoken) this.gtoken = new tTB.GoogleToken({
                iss: this.email,
                sub: this.subject,
                scope: this.scopes || this.defaultScopes,
                keyFile: this.keyFile,
                key: this.key,
                additionalClaims: this.additionalClaims,
                transporter: this.transporter
            });
            return this.gtoken
        }
        fromJSON(A) {
            if (!A) throw Error("Must pass in a JSON object containing the service account auth settings.");
            if (!A.client_email) throw Error("The incoming JSON object does not contain a client_email field");
            if (!A.private_key) throw Error("The incoming JSON object does not contain a private_key field");
            this.email = A.client_email, this.key = A.private_key, this.keyId = A.private_key_id, this.projectId = A.project_id, this.quotaProjectId = A.quota_project_id, this.universeDomain = A.universe_domain || this.universeDomain
        }
        fromStream(A, Q) {
            if (Q) this.fromStreamAsync(A).then(() => Q(), Q);
            else return this.fromStreamAsync(A)
        }
        fromStreamAsync(A) {
            return new Promise((Q, B) => {
                if (!A) throw Error("Must pass in a stream containing the service account auth settings.");
                let G = "";
                A.setEncoding("utf8").on("error", B).on("data", (Z) => G += Z).on("end", () => {
                    try {
                        let Z = JSON.parse(G);
                        this.fromJSON(Z), Q()
                    } catch (Z) {
                        B(Z)
                    }
                })
            })
        }
        fromAPIKey(A) {
            if (typeof A !== "string") throw Error("Must provide an API Key string.");
            this.apiKey = A
        }
        async getCredentials() {
            if (this.key) return {
                private_key: this.key,
                client_email: this.email
            };
            else if (this.keyFile) {
                let Q = await this.createGToken().getCredentials(this.keyFile);
                return {
                    private_key: Q.privateKey,
                    client_email: Q.clientEmail
                }
            }
            throw Error("A key or a keyFile must be provided to getCredentials.")
        }
    }
    eTB.JWT = Ms1
});
