var Mn = U((pH) => {
    var xs1 = pH && pH.__classPrivateFieldGet || function(A, Q, B, G) {
            if (B === "a" && !G) throw TypeError("Private accessor was defined without a getter");
            if (typeof Q === "function" ? A !== Q || !G : !Q.has(A)) throw TypeError("Cannot read private member from an object whose class did not declare it");
            return B === "m" ? G : B === "a" ? G.call(A) : G ? G.value : Q.get(A)
        },
        DPB = pH && pH.__classPrivateFieldSet || function(A, Q, B, G, Z) {
            if (G === "m") throw TypeError("Private method is not writable");
            if (G === "a" && !Z) throw TypeError("Private accessor was defined without a setter");
            if (typeof Q === "function" ? A !== Q || !Z : !Q.has(A)) throw TypeError("Cannot write private member to an object whose class did not declare it");
            return G === "a" ? Z.call(A, B) : Z ? Z.value = B : Q.set(A, B), B
        },
        ys1, QXA, EPB;
    Object.defineProperty(pH, "__esModule", {
        value: !0
    });
    pH.BaseExternalAccountClient = pH.DEFAULT_UNIVERSE = pH.CLOUD_RESOURCE_MANAGER = pH.EXTERNAL_ACCOUNT_TYPE = pH.EXPIRATION_TIME_OFFSET = void 0;
    var Qz3 = LA("stream"),
        Bz3 = bv(),
        Gz3 = Ss1(),
        FPB = Ln(),
        Zz3 = "urn:ietf:params:oauth:grant-type:token-exchange",
        Yz3 = "urn:ietf:params:oauth:token-type:access_token",
        vs1 = "https://www.googleapis.com/auth/cloud-platform",
        Jz3 = 3600;
    pH.EXPIRATION_TIME_OFFSET = 300000;
    pH.EXTERNAL_ACCOUNT_TYPE = "external_account";
    pH.CLOUD_RESOURCE_MANAGER = "https://cloudresourcemanager.googleapis.com/v1/projects/";
    var Xz3 = "//iam\\.googleapis\\.com/locations/[^/]+/workforcePools/[^/]+/providers/.+",
        Iz3 = "https://sts.{universeDomain}/v1/token",
        Wz3 = tr1(),
        Kz3 = bv();
    Object.defineProperty(pH, "DEFAULT_UNIVERSE", {
        enumerable: !0,
        get: function() {
            return Kz3.DEFAULT_UNIVERSE
        }
    });
    class MQ1 extends Bz3.AuthClient {
        constructor(A, Q) {
            var B;
            super({
                ...A,
                ...Q
            });
            ys1.add(this), QXA.set(this, null);
            let G = (0, FPB.originalOrCamelOptions)(A),
                Z = G.get("type");
            if (Z && Z !== pH.EXTERNAL_ACCOUNT_TYPE) throw Error(`Expected "${pH.EXTERNAL_ACCOUNT_TYPE}" type but received "${A.type}"`);
            let Y = G.get("client_id"),
                J = G.get("client_secret"),
                X = (B = G.get("token_url")) !== null && B !== void 0 ? B : Iz3.replace("{universeDomain}", this.universeDomain),
                I = G.get("subject_token_type"),
                W = G.get("workforce_pool_user_project"),
                K = G.get("service_account_impersonation_url"),
                V = G.get("service_account_impersonation"),
                H = (0, FPB.originalOrCamelOptions)(V).get("token_lifetime_seconds");
            if (this.cloudResourceManagerURL = new URL(G.get("cloud_resource_manager_url") || `https://cloudresourcemanager.${this.universeDomain}/v1/projects/`), Y) this.clientAuth = {
                confidentialClientType: "basic",
                clientId: Y,
                clientSecret: J
            };
            this.stsCredential = new Gz3.StsCredentials(X, this.clientAuth), this.scopes = G.get("scopes") || [vs1], this.cachedAccessToken = null, this.audience = G.get("audience"), this.subjectTokenType = I, this.workforcePoolUserProject = W;
            let D = new RegExp(Xz3);
            if (this.workforcePoolUserProject && !this.audience.match(D)) throw Error("workforcePoolUserProject should not be set for non-workforce pool credentials.");
            if (this.serviceAccountImpersonationUrl = K, this.serviceAccountImpersonationLifetime = H, this.serviceAccountImpersonationLifetime) this.configLifetimeRequested = !0;
            else this.configLifetimeRequested = !1, this.serviceAccountImpersonationLifetime = Jz3;
            this.projectNumber = this.getProjectNumber(this.audience), this.supplierContext = {
                audience: this.audience,
                subjectTokenType: this.subjectTokenType,
                transporter: this.transporter
            }
        }
        getServiceAccountEmail() {
            var A;
            if (this.serviceAccountImpersonationUrl) {
                if (this.serviceAccountImpersonationUrl.length > 256) throw RangeError(`URL is too long: ${this.serviceAccountImpersonationUrl}`);
                let B = /serviceAccounts\/(?<email>[^:]+):generateAccessToken$/.exec(this.serviceAccountImpersonationUrl);
                return ((A = B === null || B === void 0 ? void 0 : B.groups) === null || A === void 0 ? void 0 : A.email) || null
            }
            return null
        }
        setCredentials(A) {
            super.setCredentials(A), this.cachedAccessToken = A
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
        async getProjectId() {
            let A = this.projectNumber || this.workforcePoolUserProject;
            if (this.projectId) return this.projectId;
            else if (A) {
                let Q = await this.getRequestHeaders(),
                    B = await this.transporter.request({
                        ...MQ1.RETRY_CONFIG,
                        headers: Q,
                        url: `${this.cloudResourceManagerURL.toString()}${A}`,
                        responseType: "json"
                    });
                return this.projectId = B.data.projectId, this.projectId
            }
            return null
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
                        J = Z.config.data instanceof Qz3.Readable;
                    if (!Q && (Y === 401 || Y === 403) && !J && this.forceRefreshOnFailure) return await this.refreshAccessTokenAsync(), await this.requestAsync(A, !0)
                }
                throw G
            }
            return B
        }
        async refreshAccessTokenAsync() {
            DPB(this, QXA, xs1(this, QXA, "f") || xs1(this, ys1, "m", EPB).call(this), "f");
            try {
                return await xs1(this, QXA, "f")
            } finally {
                DPB(this, QXA, null, "f")
            }
        }
        getProjectNumber(A) {
            let Q = A.match(/\/projects\/([^/]+)/);
            if (!Q) return null;
            return Q[1]
        }
        async getImpersonatedAccessToken(A) {
            let Q = {
                    ...MQ1.RETRY_CONFIG,
                    url: this.serviceAccountImpersonationUrl,
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${A}`
                    },
                    data: {
                        scope: this.getScopesArray(),
                        lifetime: this.serviceAccountImpersonationLifetime + "s"
                    },
                    responseType: "json"
                },
                B = await this.transporter.request(Q),
                G = B.data;
            return {
                access_token: G.accessToken,
                expiry_date: new Date(G.expireTime).getTime(),
                res: B
            }
        }
        isExpired(A) {
            let Q = new Date().getTime();
            return A.expiry_date ? Q >= A.expiry_date - this.eagerRefreshThresholdMillis : !1
        }
        getScopesArray() {
            if (typeof this.scopes === "string") return [this.scopes];
            return this.scopes || [vs1]
        }
        getMetricsHeaderValue() {
            let A = process.version.replace(/^v/, ""),
                Q = this.serviceAccountImpersonationUrl !== void 0,
                B = this.credentialSourceType ? this.credentialSourceType : "unknown";
            return `gl-node/${A} auth/${Wz3.version} google-byoid-sdk source/${B} sa-impersonation/${Q} config-lifetime/${this.configLifetimeRequested}`
        }
    }
    pH.BaseExternalAccountClient = MQ1;
    QXA = new WeakMap, ys1 = new WeakSet, EPB = async function() {
        let Q = await this.retrieveSubjectToken(),
            B = {
                grantType: Zz3,
                audience: this.audience,
                requestedTokenType: Yz3,
                subjectToken: Q,
                subjectTokenType: this.subjectTokenType,
                scope: this.serviceAccountImpersonationUrl ? [vs1] : this.getScopesArray()
            },
            G = !this.clientAuth && this.workforcePoolUserProject ? {
                userProject: this.workforcePoolUserProject
            } : void 0,
            Z = {
                "x-goog-api-client": this.getMetricsHeaderValue()
            },
            Y = await this.stsCredential.exchangeToken(B, Z, G);
        if (this.serviceAccountImpersonationUrl) this.cachedAccessToken = await this.getImpersonatedAccessToken(Y.access_token);
        else if (Y.expires_in) this.cachedAccessToken = {
            access_token: Y.access_token,
            expiry_date: new Date().getTime() + Y.expires_in * 1000,
            res: Y.res
        };
        else this.cachedAccessToken = {
            access_token: Y.access_token,
            res: Y.res
        };
        return this.credentials = {}, Object.assign(this.credentials, this.cachedAccessToken), delete this.credentials.res, this.emit("tokens", {
            refresh_token: null,
            expiry_date: this.cachedAccessToken.expiry_date,
            access_token: this.cachedAccessToken.access_token,
            token_type: "Bearer",
            id_token: null
        }), this.cachedAccessToken
    }
});
