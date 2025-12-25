class cQA {
    constructor(A) {
        this.config = vkB(A), this.cryptoProvider = new _u, this.logger = new Jw(this.config.system.loggerOptions, d21, iT), this.storage = new dQA(this.logger, this.config.auth.clientId, this.cryptoProvider, lA0(this.config.auth)), this.tokenCache = new fRA(this.storage, this.logger, this.config.cache.cachePlugin)
    }
    async getAuthCodeUrl(A) {
        this.logger.info("getAuthCodeUrl called", A.correlationId);
        let Q = {
                ...A,
                ...await this.initializeBaseRequest(A),
                responseMode: A.responseMode || mv.QUERY,
                authenticationScheme: a3.BEARER,
                state: A.state || "",
                nonce: A.nonce || ""
            },
            B = await this.createAuthority(Q.authority, Q.correlationId, void 0, A.azureCloudOptions);
        return tgB(this.config, B, Q, this.logger)
    }
    async acquireTokenByCode(A, Q) {
        if (this.logger.info("acquireTokenByCode called"), A.state && Q) this.logger.info("acquireTokenByCode - validating state"), this.validateState(A.state, Q.state || ""), Q = {
            ...Q,
            state: ""
        };
        let B = {
                ...A,
                ...await this.initializeBaseRequest(A),
                authenticationScheme: a3.BEARER
            },
            G = this.initializeServerTelemetryManager(Mu.acquireTokenByCode, B.correlationId);
        try {
            let Z = await this.createAuthority(B.authority, B.correlationId, void 0, A.azureCloudOptions),
                Y = await this.buildOauthClientConfiguration(Z, B.correlationId, B.redirectUri, G),
                J = new sB1(Y);
            return this.logger.verbose("Auth code client created", B.correlationId), await J.acquireToken(B, Q)
        } catch (Z) {
            if (Z instanceof _6) Z.setCorrelationId(B.correlationId);
            throw G.cacheFailedRequest(Z), Z
        }
    }
    async acquireTokenByRefreshToken(A) {
        this.logger.info("acquireTokenByRefreshToken called", A.correlationId);
        let Q = {
                ...A,
                ...await this.initializeBaseRequest(A),
                authenticationScheme: a3.BEARER
            },
            B = this.initializeServerTelemetryManager(Mu.acquireTokenByRefreshToken, Q.correlationId);
        try {
            let G = await this.createAuthority(Q.authority, Q.correlationId, void 0, A.azureCloudOptions),
                Z = await this.buildOauthClientConfiguration(G, Q.correlationId, Q.redirectUri || "", B),
                Y = new mXA(Z);
            return this.logger.verbose("Refresh token client created", Q.correlationId), await Y.acquireToken(Q)
        } catch (G) {
            if (G instanceof _6) G.setCorrelationId(Q.correlationId);
            throw B.cacheFailedRequest(G), G
        }
    }
    async acquireTokenSilent(A) {
        let Q = {
                ...A,
                ...await this.initializeBaseRequest(A),
                forceRefresh: A.forceRefresh || !1
            },
            B = this.initializeServerTelemetryManager(Mu.acquireTokenSilent, Q.correlationId, Q.forceRefresh);
        try {
            let G = await this.createAuthority(Q.authority, Q.correlationId, void 0, A.azureCloudOptions),
                Z = await this.buildOauthClientConfiguration(G, Q.correlationId, Q.redirectUri || "", B),
                Y = new tB1(Z);
            this.logger.verbose("Silent flow client created", Q.correlationId);
            try {
                return await this.tokenCache.overwriteCache(), await this.acquireCachedTokenSilent(Q, Y, Z)
            } catch (J) {
                if (J instanceof gn && J.errorCode === EZ.tokenRefreshRequired) return new mXA(Z).acquireTokenByRefreshToken(Q);
                throw J
            }
        } catch (G) {
            if (G instanceof _6) G.setCorrelationId(Q.correlationId);
            throw B.cacheFailedRequest(G), G
        }
    }
    async acquireCachedTokenSilent(A, Q, B) {
        let [G, Z] = await Q.acquireCachedToken({
            ...A,
            scopes: A.scopes?.length ? A.scopes : [...Qz]
        });
        if (Z === cZ.PROACTIVELY_REFRESHED) {
            this.logger.info("ClientApplication:acquireCachedTokenSilent - Cached access token's refreshOn property has been exceeded'. It's not expired, but must be refreshed.");
            let Y = new mXA(B);
            try {
                await Y.acquireTokenByRefreshToken(A)
            } catch {}
        }
        return G
    }
    async acquireTokenByUsernamePassword(A) {
        this.logger.info("acquireTokenByUsernamePassword called", A.correlationId);
        let Q = {
                ...A,
                ...await this.initializeBaseRequest(A)
            },
            B = this.initializeServerTelemetryManager(Mu.acquireTokenByUsernamePassword, Q.correlationId);
        try {
            let G = await this.createAuthority(Q.authority, Q.correlationId, void 0, A.azureCloudOptions),
                Z = await this.buildOauthClientConfiguration(G, Q.correlationId, "", B),
                Y = new oRA(Z);
            return this.logger.verbose("Username password client created", Q.correlationId), await Y.acquireToken(Q)
        } catch (G) {
            if (G instanceof _6) G.setCorrelationId(Q.correlationId);
            throw B.cacheFailedRequest(G), G
        }
    }
    getTokenCache() {
        return this.logger.info("getTokenCache called"), this.tokenCache
    }
    validateState(A, Q) {
        if (!A) throw aJ.createStateNotFoundError();
        if (A !== Q) throw YQ(EZ.stateMismatch)
    }
    getLogger() {
        return this.logger
    }
    setLogger(A) {
        this.logger = A
    }
    async buildOauthClientConfiguration(A, Q, B, G) {
        return this.logger.verbose("buildOauthClientConfiguration called", Q), this.logger.info(`Building oauth client configuration with the following authority: ${A.tokenEndpoint}.`, Q), G?.updateRegionDiscoveryMetadata(A.regionDiscoveryMetadata), {
            authOptions: {
                clientId: this.config.auth.clientId,
                authority: A,
                clientCapabilities: this.config.auth.clientCapabilities,
                redirectUri: B
            },
            loggerOptions: {
                logLevel: this.config.system.loggerOptions.logLevel,
                loggerCallback: this.config.system.loggerOptions.loggerCallback,
                piiLoggingEnabled: this.config.system.loggerOptions.piiLoggingEnabled,
                correlationId: Q
            },
            cacheOptions: {
                claimsBasedCachingEnabled: this.config.cache.claimsBasedCachingEnabled
            },
            cryptoInterface: this.cryptoProvider,
            networkInterface: this.config.system.networkClient,
            storageInterface: this.storage,
            serverTelemetryManager: G,
            clientCredentials: {
                clientSecret: this.clientSecret,
                clientAssertion: await this.getClientAssertion(A)
            },
            libraryInfo: {
                sku: iC.MSAL_SKU,
                version: iT,
                cpu: process.arch || c0.EMPTY_STRING,
                os: process.platform || c0.EMPTY_STRING
            },
            telemetry: this.config.telemetry,
            persistencePlugin: this.config.cache.cachePlugin,
            serializableCache: this.tokenCache
        }
    }
    async getClientAssertion(A) {
        if (this.developerProvidedClientAssertion) this.clientAssertion = lT.fromAssertion(await lC(this.developerProvidedClientAssertion, this.config.auth.clientId, A.tokenEndpoint));
        return this.clientAssertion && {
            assertion: this.clientAssertion.getJwt(this.cryptoProvider, this.config.auth.clientId, A.tokenEndpoint),
            assertionType: iC.JWT_BEARER_ASSERTION_TYPE
        }
    }
    async initializeBaseRequest(A) {
        if (this.logger.verbose("initializeRequestScopes called", A.correlationId), A.authenticationScheme && A.authenticationScheme === a3.POP) this.logger.verbose("Authentication Scheme 'pop' is not supported yet, setting Authentication Scheme to 'Bearer' for request", A.correlationId);
        if (A.authenticationScheme = a3.BEARER, this.config.cache.claimsBasedCachingEnabled && A.claims && !lZ.isEmptyObj(A.claims)) A.requestedClaimsHash = await this.cryptoProvider.hashString(A.claims);
        return {
            ...A,
            scopes: [...A && A.scopes || [], ...Qz],
            correlationId: A && A.correlationId || this.cryptoProvider.createNewGuid(),
            authority: A.authority || this.config.auth.authority
        }
    }
    initializeServerTelemetryManager(A, Q, B) {
        let G = {
            clientId: this.config.auth.clientId,
            correlationId: Q,
            apiId: A,
            forceRefresh: B || !1
        };
        return new rn(G, this.storage)
    }
    async createAuthority(A, Q, B, G) {
        this.logger.verbose("createAuthority called", Q);
        let Z = OV.generateAuthority(A, G || this.config.auth.azureCloudOptions),
            Y = {
                protocolMode: this.config.auth.protocolMode,
                knownAuthorities: this.config.auth.knownAuthorities,
                cloudDiscoveryMetadata: this.config.auth.cloudDiscoveryMetadata,
                authorityMetadata: this.config.auth.authorityMetadata,
                azureRegionConfiguration: B,
                skipAuthorityMetadataCache: this.config.auth.skipAuthorityMetadataCache
            };
        return gB1.createDiscoveredInstance(Z, this.config.system.networkClient, this.storage, Y, this.logger, Q)
    }
    clearCache() {
        this.storage.clear()
    }
}
