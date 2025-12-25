var c21 = O(() => {
    qG(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    lQA = class lQA extends Gz {
        constructor(A, Q) {
            super(A);
            this.appTokenProvider = Q
        }
        async acquireToken(A) {
            if (A.skipCache || A.claims) return this.executeTokenRequest(A, this.authority);
            let [Q, B] = await this.getCachedAuthenticationResult(A, this.config, this.cryptoUtils, this.authority, this.cacheManager, this.serverTelemetryManager);
            if (Q) {
                if (B === cZ.PROACTIVELY_REFRESHED) {
                    this.logger.info("ClientCredentialClient:getCachedAuthenticationResult - Cached access token's refreshOn property has been exceeded'. It's not expired, but must be refreshed.");
                    let G = !0;
                    await this.executeTokenRequest(A, this.authority, G)
                }
                return Q
            } else return this.executeTokenRequest(A, this.authority)
        }
        async getCachedAuthenticationResult(A, Q, B, G, Z, Y) {
            let J = Q,
                X = Q,
                I = cZ.NOT_APPLICABLE,
                W;
            if (J.serializableCache && J.persistencePlugin) W = new IR(J.serializableCache, !1), await J.persistencePlugin.beforeCacheAccess(W);
            let K = this.readAccessTokenFromCache(G, X.managedIdentityId?.id || J.authOptions.clientId, new zI(A.scopes || []), Z, A.correlationId);
            if (J.serializableCache && J.persistencePlugin && W) await J.persistencePlugin.afterCacheAccess(W);
            if (!K) return Y?.setCacheOutcome(cZ.NO_CACHED_ACCESS_TOKEN), [null, cZ.NO_CACHED_ACCESS_TOKEN];
            if (eY.isTokenExpired(K.expiresOn, J.systemOptions?.tokenRenewalOffsetSeconds || LXA)) return Y?.setCacheOutcome(cZ.CACHED_ACCESS_TOKEN_EXPIRED), [null, cZ.CACHED_ACCESS_TOKEN_EXPIRED];
            if (K.refreshOn && eY.isTokenExpired(K.refreshOn.toString(), 0)) I = cZ.PROACTIVELY_REFRESHED, Y?.setCacheOutcome(cZ.PROACTIVELY_REFRESHED);
            return [await CI.generateAuthenticationResult(B, G, {
                account: null,
                idToken: null,
                accessToken: K,
                refreshToken: null,
                appMetadata: null
            }, !0, A), I]
        }
        readAccessTokenFromCache(A, Q, B, G, Z) {
            let Y = {
                    homeAccountId: c0.EMPTY_STRING,
                    environment: A.canonicalAuthorityUrlComponents.HostNameAndPort,
                    credentialType: wG.ACCESS_TOKEN,
                    clientId: Q,
                    realm: A.tenant,
                    target: zI.createSearchScopes(B.asArray())
                },
                J = G.getAccessTokensByFilter(Y, Z);
            if (J.length < 1) return null;
            else if (J.length > 1) throw YQ(EZ.multipleMatchingTokens);
            return J[0]
        }
        async executeTokenRequest(A, Q, B) {
            let G, Z;
            if (this.appTokenProvider) {
                this.logger.info("Using appTokenProvider extensibility.");
                let X = {
                    correlationId: A.correlationId,
                    tenantId: this.config.authOptions.authority.tenant,
                    scopes: A.scopes,
                    claims: A.claims
                };
                Z = eY.nowSeconds();
                let I = await this.appTokenProvider(X);
                G = {
                    access_token: I.accessToken,
                    expires_in: I.expiresInSeconds,
                    refresh_in: I.refreshInSeconds,
                    token_type: a3.BEARER
                }
            } else {
                let X = this.createTokenQueryParameters(A),
                    I = B8.appendQueryString(Q.tokenEndpoint, X),
                    W = await this.createTokenRequestBody(A),
                    K = this.createTokenRequestHeaders(),
                    V = {
                        clientId: this.config.authOptions.clientId,
                        authority: A.authority,
                        scopes: A.scopes,
                        claims: A.claims,
                        authenticationScheme: A.authenticationScheme,
                        resourceRequestMethod: A.resourceRequestMethod,
                        resourceRequestUri: A.resourceRequestUri,
                        shrClaims: A.shrClaims,
                        sshKid: A.sshKid
                    };
                this.logger.info("Sending token request to endpoint: " + Q.tokenEndpoint), Z = eY.nowSeconds();
                let H = await this.executePostToTokenEndpoint(I, W, K, V, A.correlationId);
                G = H.body, G.status = H.status
            }
            let Y = new CI(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.config.serializableCache, this.config.persistencePlugin);
            return Y.validateTokenResponse(G, B), await Y.handleServerTokenResponse(G, this.authority, Z, A)
        }
        async createTokenRequestBody(A) {
            let Q = new Map;
            if (J2.addClientId(Q, this.config.authOptions.clientId), J2.addScopes(Q, A.scopes, !1), J2.addGrantType(Q, Yw.CLIENT_CREDENTIALS_GRANT), J2.addLibraryInfo(Q, this.config.libraryInfo), J2.addApplicationTelemetry(Q, this.config.telemetry.application), J2.addThrottling(Q), this.serverTelemetryManager) J2.addServerTelemetry(Q, this.serverTelemetryManager);
            let B = A.correlationId || this.config.cryptoInterface.createNewGuid();
            if (J2.addCorrelationId(Q, B), this.config.clientCredentials.clientSecret) J2.addClientSecret(Q, this.config.clientCredentials.clientSecret);
            let G = A.clientAssertion || this.config.clientCredentials.clientAssertion;
            if (G) J2.addClientAssertion(Q, await lC(G.assertion, this.config.authOptions.clientId, A.resourceRequestUri)), J2.addClientAssertionType(Q, G.assertionType);
            if (!lZ.isEmptyObj(A.claims) || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) J2.addClaims(Q, A.claims, this.config.authOptions.clientCapabilities);
            return CF.mapToQueryString(Q)
        }
    }
});
