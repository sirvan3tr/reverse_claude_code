var WSB = U((EF) => {
    var Rn = EF && EF.__classPrivateFieldGet || function(A, Q, B, G) {
            if (B === "a" && !G) throw TypeError("Private accessor was defined without a getter");
            if (typeof Q === "function" ? A !== Q || !G : !Q.has(A)) throw TypeError("Cannot read private member from an object whose class did not declare it");
            return B === "m" ? G : B === "a" ? G.call(A) : G ? G.value : Q.get(A)
        },
        ZSB = EF && EF.__classPrivateFieldSet || function(A, Q, B, G, Z) {
            if (G === "m") throw TypeError("Private method is not writable");
            if (G === "a" && !Z) throw TypeError("Private accessor was defined without a setter");
            if (typeof Q === "function" ? A !== Q || !Z : !Q.has(A)) throw TypeError("Cannot write private member to an object whose class did not declare it");
            return G === "a" ? Z.call(A, B) : Z ? Z.value = B : Q.set(A, B), B
        },
        _n, JXA, XXA, ISB;
    Object.defineProperty(EF, "__esModule", {
        value: !0
    });
    EF.GoogleAuth = EF.GoogleAuthExceptionMessages = EF.CLOUD_SDK_CLIENT_ID = void 0;
    var rz3 = LA("child_process"),
        QMA = LA("fs"),
        eOA = dOA(),
        sz3 = LA("os"),
        Xt1 = LA("path"),
        tz3 = nJA(),
        ez3 = cOA(),
        AC3 = Xs1(),
        QC3 = Is1(),
        BC3 = Ws1(),
        ZXA = Rs1(),
        YSB = _s1(),
        YXA = js1(),
        GC3 = Zt1(),
        AMA = Mn(),
        Jt1 = bv(),
        JSB = GSB(),
        XSB = Ln();
    EF.CLOUD_SDK_CLIENT_ID = "764086051850-6qr4p6gpi6hn506pt8ejuq83di341hur.apps.googleusercontent.com";
    EF.GoogleAuthExceptionMessages = {
        API_KEY_WITH_CREDENTIALS: "API Keys and Credentials are mutually exclusive authentication methods and cannot be used together.",
        NO_PROJECT_ID_FOUND: `Unable to detect a Project Id in the current environment. 
To learn more about authentication and Google APIs, visit: 
https://cloud.google.com/docs/authentication/getting-started`,
        NO_CREDENTIALS_FOUND: `Unable to find credentials in current environment. 
To learn more about authentication and Google APIs, visit: 
https://cloud.google.com/docs/authentication/getting-started`,
        NO_ADC_FOUND: "Could not load the default credentials. Browse to https://cloud.google.com/docs/authentication/getting-started for more information.",
        NO_UNIVERSE_DOMAIN_FOUND: `Unable to detect a Universe Domain in the current environment.
To learn more about Universe Domain retrieval, visit: 
https://cloud.google.com/compute/docs/metadata/predefined-metadata-keys`
    };
    class It1 {
        get isGCE() {
            return this.checkIsGCE
        }
        constructor(A = {}) {
            if (_n.add(this), this.checkIsGCE = void 0, this.jsonContent = null, this.cachedCredential = null, JXA.set(this, null), this.clientOptions = {}, this._cachedProjectId = A.projectId || null, this.cachedCredential = A.authClient || null, this.keyFilename = A.keyFilename || A.keyFile, this.scopes = A.scopes, this.clientOptions = A.clientOptions || {}, this.jsonContent = A.credentials || null, this.apiKey = A.apiKey || this.clientOptions.apiKey || null, this.apiKey && (this.jsonContent || this.clientOptions.credentials)) throw RangeError(EF.GoogleAuthExceptionMessages.API_KEY_WITH_CREDENTIALS);
            if (A.universeDomain) this.clientOptions.universeDomain = A.universeDomain
        }
        setGapicJWTValues(A) {
            A.defaultServicePath = this.defaultServicePath, A.useJWTAccessWithScope = this.useJWTAccessWithScope, A.defaultScopes = this.defaultScopes
        }
        getProjectId(A) {
            if (A) this.getProjectIdAsync().then((Q) => A(null, Q), A);
            else return this.getProjectIdAsync()
        }
        async getProjectIdOptional() {
            try {
                return await this.getProjectId()
            } catch (A) {
                if (A instanceof Error && A.message === EF.GoogleAuthExceptionMessages.NO_PROJECT_ID_FOUND) return null;
                else throw A
            }
        }
        async findAndCacheProjectId() {
            let A = null;
            if (A || (A = await this.getProductionProjectId()), A || (A = await this.getFileProjectId()), A || (A = await this.getDefaultServiceProjectId()), A || (A = await this.getGCEProjectId()), A || (A = await this.getExternalAccountClientProjectId()), A) return this._cachedProjectId = A, A;
            else throw Error(EF.GoogleAuthExceptionMessages.NO_PROJECT_ID_FOUND)
        }
        async getProjectIdAsync() {
            if (this._cachedProjectId) return this._cachedProjectId;
            if (!this._findProjectIdPromise) this._findProjectIdPromise = this.findAndCacheProjectId();
            return this._findProjectIdPromise
        }
        async getUniverseDomainFromMetadataServer() {
            var A;
            let Q;
            try {
                Q = await eOA.universe("universe-domain"), Q || (Q = Jt1.DEFAULT_UNIVERSE)
            } catch (B) {
                if (B && ((A = B === null || B === void 0 ? void 0 : B.response) === null || A === void 0 ? void 0 : A.status) === 404) Q = Jt1.DEFAULT_UNIVERSE;
                else throw B
            }
            return Q
        }
        async getUniverseDomain() {
            let A = (0, XSB.originalOrCamelOptions)(this.clientOptions).get("universe_domain");
            try {
                A !== null && A !== void 0 || (A = (await this.getClient()).universeDomain)
            } catch (Q) {
                A !== null && A !== void 0 || (A = Jt1.DEFAULT_UNIVERSE)
            }
            return A
        }
        getAnyScopes() {
            return this.scopes || this.defaultScopes
        }
        getApplicationDefault(A = {}, Q) {
            let B;
            if (typeof A === "function") Q = A;
            else B = A;
            if (Q) this.getApplicationDefaultAsync(B).then((G) => Q(null, G.credential, G.projectId), Q);
            else return this.getApplicationDefaultAsync(B)
        }
        async getApplicationDefaultAsync(A = {}) {
            if (this.cachedCredential) return await Rn(this, _n, "m", XXA).call(this, this.cachedCredential, null);
            let Q;
            if (Q = await this._tryGetApplicationCredentialsFromEnvironmentVariable(A), Q) {
                if (Q instanceof ZXA.JWT) Q.scopes = this.scopes;
                else if (Q instanceof AMA.BaseExternalAccountClient) Q.scopes = this.getAnyScopes();
                return await Rn(this, _n, "m", XXA).call(this, Q)
            }
            if (Q = await this._tryGetApplicationCredentialsFromWellKnownFile(A), Q) {
                if (Q instanceof ZXA.JWT) Q.scopes = this.scopes;
                else if (Q instanceof AMA.BaseExternalAccountClient) Q.scopes = this.getAnyScopes();
                return await Rn(this, _n, "m", XXA).call(this, Q)
            }
            if (await this._checkIsGCE()) return A.scopes = this.getAnyScopes(), await Rn(this, _n, "m", XXA).call(this, new AC3.Compute(A));
            throw Error(EF.GoogleAuthExceptionMessages.NO_ADC_FOUND)
        }
        async _checkIsGCE() {
            if (this.checkIsGCE === void 0) this.checkIsGCE = eOA.getGCPResidency() || await eOA.isAvailable();
            return this.checkIsGCE
        }
        async _tryGetApplicationCredentialsFromEnvironmentVariable(A) {
            let Q = process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.google_application_credentials;
            if (!Q || Q.length === 0) return null;
            try {
                return this._getApplicationCredentialsFromFilePath(Q, A)
            } catch (B) {
                if (B instanceof Error) B.message = `Unable to read the credential file specified by the GOOGLE_APPLICATION_CREDENTIALS environment variable: ${B.message}`;
                throw B
            }
        }
        async _tryGetApplicationCredentialsFromWellKnownFile(A) {
            let Q = null;
            if (this._isWindows()) Q = process.env.APPDATA;
            else {
                let G = process.env.HOME;
                if (G) Q = Xt1.join(G, ".config")
            }
            if (Q) {
                if (Q = Xt1.join(Q, "gcloud", "application_default_credentials.json"), !QMA.existsSync(Q)) Q = null
            }
            if (!Q) return null;
            return await this._getApplicationCredentialsFromFilePath(Q, A)
        }
        async _getApplicationCredentialsFromFilePath(A, Q = {}) {
            if (!A || A.length === 0) throw Error("The file path is invalid.");
            try {
                if (A = QMA.realpathSync(A), !QMA.lstatSync(A).isFile()) throw Error()
            } catch (G) {
                if (G instanceof Error) G.message = `The file at ${A} does not exist, or it is not a file. ${G.message}`;
                throw G
            }
            let B = QMA.createReadStream(A);
            return this.fromStream(B, Q)
        }
        fromImpersonatedJSON(A) {
            var Q, B, G, Z;
            if (!A) throw Error("Must pass in a JSON object containing an  impersonated refresh token");
            if (A.type !== YXA.IMPERSONATED_ACCOUNT_TYPE) throw Error(`The incoming JSON object does not have the "${YXA.IMPERSONATED_ACCOUNT_TYPE}" type`);
            if (!A.source_credentials) throw Error("The incoming JSON object does not contain a source_credentials field");
            if (!A.service_account_impersonation_url) throw Error("The incoming JSON object does not contain a service_account_impersonation_url field");
            let Y = this.fromJSON(A.source_credentials);
            if (((Q = A.service_account_impersonation_url) === null || Q === void 0 ? void 0 : Q.length) > 256) throw RangeError(`Target principal is too long: ${A.service_account_impersonation_url}`);
            let J = (G = (B = /(?<target>[^/]+):(generateAccessToken|generateIdToken)$/.exec(A.service_account_impersonation_url)) === null || B === void 0 ? void 0 : B.groups) === null || G === void 0 ? void 0 : G.target;
            if (!J) throw RangeError(`Cannot extract target principal from ${A.service_account_impersonation_url}`);
            let X = (Z = this.getAnyScopes()) !== null && Z !== void 0 ? Z : [];
            return new YXA.Impersonated({
                ...A,
                sourceClient: Y,
                targetPrincipal: J,
                targetScopes: Array.isArray(X) ? X : [X]
            })
        }
        fromJSON(A, Q = {}) {
            let B, G = (0, XSB.originalOrCamelOptions)(Q).get("universe_domain");
            if (A.type === YSB.USER_REFRESH_ACCOUNT_TYPE) B = new YSB.UserRefreshClient(Q), B.fromJSON(A);
            else if (A.type === YXA.IMPERSONATED_ACCOUNT_TYPE) B = this.fromImpersonatedJSON(A);
            else if (A.type === AMA.EXTERNAL_ACCOUNT_TYPE) B = GC3.ExternalAccountClient.fromJSON(A, Q), B.scopes = this.getAnyScopes();
            else if (A.type === JSB.EXTERNAL_ACCOUNT_AUTHORIZED_USER_TYPE) B = new JSB.ExternalAccountAuthorizedUserClient(A, Q);
            else Q.scopes = this.scopes, B = new ZXA.JWT(Q), this.setGapicJWTValues(B), B.fromJSON(A);
            if (G) B.universeDomain = G;
            return B
        }
        _cacheClientFromJSON(A, Q) {
            let B = this.fromJSON(A, Q);
            return this.jsonContent = A, this.cachedCredential = B, B
        }
        fromStream(A, Q = {}, B) {
            let G = {};
            if (typeof Q === "function") B = Q;
            else G = Q;
            if (B) this.fromStreamAsync(A, G).then((Z) => B(null, Z), B);
            else return this.fromStreamAsync(A, G)
        }
        fromStreamAsync(A, Q) {
            return new Promise((B, G) => {
                if (!A) throw Error("Must pass in a stream containing the Google auth settings.");
                let Z = [];
                A.setEncoding("utf8").on("error", G).on("data", (Y) => Z.push(Y)).on("end", () => {
                    try {
                        try {
                            let Y = JSON.parse(Z.join("")),
                                J = this._cacheClientFromJSON(Y, Q);
                            return B(J)
                        } catch (Y) {
                            if (!this.keyFilename) throw Y;
                            let J = new ZXA.JWT({
                                ...this.clientOptions,
                                keyFile: this.keyFilename
                            });
                            return this.cachedCredential = J, this.setGapicJWTValues(J), B(J)
                        }
                    } catch (Y) {
                        return G(Y)
                    }
                })
            })
        }
        fromAPIKey(A, Q = {}) {
            return new ZXA.JWT({
                ...Q,
                apiKey: A
            })
        }
        _isWindows() {
            let A = sz3.platform();
            if (A && A.length >= 3) {
                if (A.substring(0, 3).toLowerCase() === "win") return !0
            }
            return !1
        }
        async getDefaultServiceProjectId() {
            return new Promise((A) => {
                (0, rz3.exec)("gcloud config config-helper --format json", (Q, B) => {
                    if (!Q && B) try {
                        let G = JSON.parse(B).configuration.properties.core.project;
                        A(G);
                        return
                    } catch (G) {}
                    A(null)
                })
            })
        }
        getProductionProjectId() {
            return process.env.GCLOUD_PROJECT || process.env.GOOGLE_CLOUD_PROJECT || process.env.gcloud_project || process.env.google_cloud_project
        }
        async getFileProjectId() {
            if (this.cachedCredential) return this.cachedCredential.projectId;
            if (this.keyFilename) {
                let Q = await this.getClient();
                if (Q && Q.projectId) return Q.projectId
            }
            let A = await this._tryGetApplicationCredentialsFromEnvironmentVariable();
            if (A) return A.projectId;
            else return null
        }
        async getExternalAccountClientProjectId() {
            if (!this.jsonContent || this.jsonContent.type !== AMA.EXTERNAL_ACCOUNT_TYPE) return null;
            return await (await this.getClient()).getProjectId()
        }
        async getGCEProjectId() {
            try {
                return await eOA.project("project-id")
            } catch (A) {
                return null
            }
        }
        getCredentials(A) {
            if (A) this.getCredentialsAsync().then((Q) => A(null, Q), A);
            else return this.getCredentialsAsync()
        }
        async getCredentialsAsync() {
            let A = await this.getClient();
            if (A instanceof YXA.Impersonated) return {
                client_email: A.getTargetPrincipal()
            };
            if (A instanceof AMA.BaseExternalAccountClient) {
                let Q = A.getServiceAccountEmail();
                if (Q) return {
                    client_email: Q,
                    universe_domain: A.universeDomain
                }
            }
            if (this.jsonContent) return {
                client_email: this.jsonContent.client_email,
                private_key: this.jsonContent.private_key,
                universe_domain: this.jsonContent.universe_domain
            };
            if (await this._checkIsGCE()) {
                let [Q, B] = await Promise.all([eOA.instance("service-accounts/default/email"), this.getUniverseDomain()]);
                return {
                    client_email: Q,
                    universe_domain: B
                }
            }
            throw Error(EF.GoogleAuthExceptionMessages.NO_CREDENTIALS_FOUND)
        }
        async getClient() {
            if (this.cachedCredential) return this.cachedCredential;
            ZSB(this, JXA, Rn(this, JXA, "f") || Rn(this, _n, "m", ISB).call(this), "f");
            try {
                return await Rn(this, JXA, "f")
            } finally {
                ZSB(this, JXA, null, "f")
            }
        }
        async getIdTokenClient(A) {
            let Q = await this.getClient();
            if (!("fetchIdToken" in Q)) throw Error("Cannot fetch ID token in this environment, use GCE or set the GOOGLE_APPLICATION_CREDENTIALS environment variable to a service account credentials JSON file.");
            return new QC3.IdTokenClient({
                targetAudience: A,
                idTokenProvider: Q
            })
        }
        async getAccessToken() {
            return (await (await this.getClient()).getAccessToken()).token
        }
        async getRequestHeaders(A) {
            return (await this.getClient()).getRequestHeaders(A)
        }
        async authorizeRequest(A) {
            A = A || {};
            let Q = A.url || A.uri,
                G = await (await this.getClient()).getRequestHeaders(Q);
            return A.headers = Object.assign(A.headers || {}, G), A
        }
        async request(A) {
            return (await this.getClient()).request(A)
        }
        getEnv() {
            return (0, BC3.getEnv)()
        }
        async sign(A, Q) {
            let B = await this.getClient(),
                G = await this.getUniverseDomain();
            if (Q = Q || `https://iamcredentials.${G}/v1/projects/-/serviceAccounts/`, B instanceof YXA.Impersonated) return (await B.sign(A)).signedBlob;
            let Z = (0, tz3.createCrypto)();
            if (B instanceof ZXA.JWT && B.key) return await Z.sign(B.key, A);
            let Y = await this.getCredentials();
            if (!Y.client_email) throw Error("Cannot sign data without `client_email`.");
            return this.signBlob(Z, Y.client_email, A, Q)
        }
        async signBlob(A, Q, B, G) {
            let Z = new URL(G + `${Q}:signBlob`);
            return (await this.request({
                method: "POST",
                url: Z.href,
                data: {
                    payload: A.encodeBase64StringUtf8(B)
                },
                retry: !0,
                retryConfig: {
                    httpMethodsToRetry: ["POST"]
                }
            })).data.signedBlob
        }
    }
    EF.GoogleAuth = It1;
    JXA = new WeakMap, _n = new WeakSet, XXA = async function(Q, B = process.env.GOOGLE_CLOUD_QUOTA_PROJECT || null) {
        let G = await this.getProjectIdOptional();
        if (B) Q.quotaProjectId = B;
        return this.cachedCredential = Q, {
            credential: Q,
            projectId: G
        }
    }, ISB = async function() {
        if (this.jsonContent) return this._cacheClientFromJSON(this.jsonContent, this.clientOptions);
        else if (this.keyFilename) {
            let Q = Xt1.resolve(this.keyFilename),
                B = QMA.createReadStream(Q);
            return await this.fromStreamAsync(B, this.clientOptions)
        } else if (this.apiKey) {
            let Q = await this.fromAPIKey(this.apiKey, this.clientOptions);
            Q.scopes = this.scopes;
            let {
                credential: B
            } = await Rn(this, _n, "m", XXA).call(this, Q);
            return B
        } else {
            let {
                credential: Q
            } = await this.getApplicationDefaultAsync(this.clientOptions);
            return Q
        }
    };
    It1.DefaultTransporter = ez3.DefaultTransporter
});
