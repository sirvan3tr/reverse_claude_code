var e10 = O(() => {
    qG();
    vRA(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    tRA = class tRA extends Gz {
        constructor(A) {
            super(A)
        }
        async acquireToken(A) {
            if (this.scopeSet = new zI(A.scopes || []), this.userAssertionHash = await this.cryptoUtils.hashString(A.oboAssertion), A.skipCache || A.claims) return this.executeTokenRequest(A, this.authority, this.userAssertionHash);
            try {
                return await this.getCachedAuthenticationResult(A)
            } catch (Q) {
                return await this.executeTokenRequest(A, this.authority, this.userAssertionHash)
            }
        }
        async getCachedAuthenticationResult(A) {
            let Q = this.readAccessTokenFromCacheForOBO(this.config.authOptions.clientId, A);
            if (!Q) throw this.serverTelemetryManager?.setCacheOutcome(cZ.NO_CACHED_ACCESS_TOKEN), this.logger.info("SilentFlowClient:acquireCachedToken - No access token found in cache for the given properties."), YQ(EZ.tokenRefreshRequired);
            else if (eY.isTokenExpired(Q.expiresOn, this.config.systemOptions.tokenRenewalOffsetSeconds)) throw this.serverTelemetryManager?.setCacheOutcome(cZ.CACHED_ACCESS_TOKEN_EXPIRED), this.logger.info(`OnbehalfofFlow:getCachedAuthenticationResult - Cached access token is expired or will expire within ${this.config.systemOptions.tokenRenewalOffsetSeconds} seconds.`), YQ(EZ.tokenRefreshRequired);
            let B = this.readIdTokenFromCacheForOBO(Q.homeAccountId, A.correlationId),
                G, Z = null;
            if (B) {
                G = NB1.extractTokenClaims(B.secret, Iw.base64Decode);
                let Y = G.oid || G.sub,
                    J = {
                        homeAccountId: B.homeAccountId,
                        environment: B.environment,
                        tenantId: B.realm,
                        username: c0.EMPTY_STRING,
                        localAccountId: Y || c0.EMPTY_STRING
                    };
                Z = this.cacheManager.getAccount(this.cacheManager.generateAccountKey(J), A.correlationId)
            }
            if (this.config.serverTelemetryManager) this.config.serverTelemetryManager.incrementCacheHits();
            return CI.generateAuthenticationResult(this.cryptoUtils, this.authority, {
                account: Z,
                accessToken: Q,
                idToken: B,
                refreshToken: null,
                appMetadata: null
            }, !0, A, G)
        }
        readIdTokenFromCacheForOBO(A, Q) {
            let B = {
                    homeAccountId: A,
                    environment: this.authority.canonicalAuthorityUrlComponents.HostNameAndPort,
                    credentialType: wG.ID_TOKEN,
                    clientId: this.config.authOptions.clientId,
                    realm: this.authority.tenant
                },
                G = this.cacheManager.getIdTokensByFilter(B, Q);
            if (Object.values(G).length < 1) return null;
            return Object.values(G)[0]
        }
        readAccessTokenFromCacheForOBO(A, Q) {
            let B = Q.authenticationScheme || a3.BEARER,
                Z = {
                    credentialType: B && B.toLowerCase() !== a3.BEARER.toLowerCase() ? wG.ACCESS_TOKEN_WITH_AUTH_SCHEME : wG.ACCESS_TOKEN,
                    clientId: A,
                    target: zI.createSearchScopes(this.scopeSet.asArray()),
                    tokenType: B,
                    keyId: Q.sshKid,
                    requestedClaimsHash: Q.requestedClaimsHash,
                    userAssertionHash: this.userAssertionHash
                },
                Y = this.cacheManager.getAccessTokensByFilter(Z, Q.correlationId),
                J = Y.length;
            if (J < 1) return null;
            else if (J > 1) throw YQ(EZ.multipleMatchingTokens);
            return Y[0]
        }
        async executeTokenRequest(A, Q, B) {
            let G = this.createTokenQueryParameters(A),
                Z = B8.appendQueryString(Q.tokenEndpoint, G),
                Y = await this.createTokenRequestBody(A),
                J = this.createTokenRequestHeaders(),
                X = {
                    clientId: this.config.authOptions.clientId,
                    authority: A.authority,
                    scopes: A.scopes,
                    claims: A.claims,
                    authenticationScheme: A.authenticationScheme,
                    resourceRequestMethod: A.resourceRequestMethod,
                    resourceRequestUri: A.resourceRequestUri,
                    shrClaims: A.shrClaims,
                    sshKid: A.sshKid
                },
                I = eY.nowSeconds(),
                W = await this.executePostToTokenEndpoint(Z, Y, J, X, A.correlationId),
                K = new CI(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.config.serializableCache, this.config.persistencePlugin);
            return K.validateTokenResponse(W.body), await K.handleServerTokenResponse(W.body, this.authority, I, A, void 0, B)
        }
        async createTokenRequestBody(A) {
            let Q = new Map;
            if (J2.addClientId(Q, this.config.authOptions.clientId), J2.addScopes(Q, A.scopes), J2.addGrantType(Q, Yw.JWT_BEARER), J2.addClientInfo(Q), J2.addLibraryInfo(Q, this.config.libraryInfo), J2.addApplicationTelemetry(Q, this.config.telemetry.application), J2.addThrottling(Q), this.serverTelemetryManager) J2.addServerTelemetry(Q, this.serverTelemetryManager);
            let B = A.correlationId || this.config.cryptoInterface.createNewGuid();
            if (J2.addCorrelationId(Q, B), J2.addRequestTokenUse(Q, PQA.ON_BEHALF_OF), J2.addOboAssertion(Q, A.oboAssertion), this.config.clientCredentials.clientSecret) J2.addClientSecret(Q, this.config.clientCredentials.clientSecret);
            let G = this.config.clientCredentials.clientAssertion;
            if (G) J2.addClientAssertion(Q, await lC(G.assertion, this.config.authOptions.clientId, A.resourceRequestUri)), J2.addClientAssertionType(Q, G.assertionType);
            if (A.claims || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) J2.addClaims(Q, A.claims, this.config.authOptions.clientCapabilities);
            return CF.mapToQueryString(Q)
        }
    }
});
