var r10 = O(() => {
    qG(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    oRA = class oRA extends Gz {
        constructor(A) {
            super(A)
        }
        async acquireToken(A) {
            this.logger.info("in acquireToken call in username-password client");
            let Q = eY.nowSeconds(),
                B = await this.executeTokenRequest(this.authority, A),
                G = new CI(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.config.serializableCache, this.config.persistencePlugin);
            return G.validateTokenResponse(B.body), G.handleServerTokenResponse(B.body, this.authority, Q, A)
        }
        async executeTokenRequest(A, Q) {
            let B = this.createTokenQueryParameters(Q),
                G = B8.appendQueryString(A.tokenEndpoint, B),
                Z = await this.createTokenRequestBody(Q),
                Y = this.createTokenRequestHeaders({
                    credential: Q.username,
                    type: dC.UPN
                }),
                J = {
                    clientId: this.config.authOptions.clientId,
                    authority: A.canonicalAuthority,
                    scopes: Q.scopes,
                    claims: Q.claims,
                    authenticationScheme: Q.authenticationScheme,
                    resourceRequestMethod: Q.resourceRequestMethod,
                    resourceRequestUri: Q.resourceRequestUri,
                    shrClaims: Q.shrClaims,
                    sshKid: Q.sshKid
                };
            return this.executePostToTokenEndpoint(G, Z, Y, J, Q.correlationId)
        }
        async createTokenRequestBody(A) {
            let Q = new Map;
            if (J2.addClientId(Q, this.config.authOptions.clientId), J2.addUsername(Q, A.username), J2.addPassword(Q, A.password), J2.addScopes(Q, A.scopes), J2.addResponseType(Q, qXA.IDTOKEN_TOKEN), J2.addGrantType(Q, Yw.RESOURCE_OWNER_PASSWORD_GRANT), J2.addClientInfo(Q), J2.addLibraryInfo(Q, this.config.libraryInfo), J2.addApplicationTelemetry(Q, this.config.telemetry.application), J2.addThrottling(Q), this.serverTelemetryManager) J2.addServerTelemetry(Q, this.serverTelemetryManager);
            let B = A.correlationId || this.config.cryptoInterface.createNewGuid();
            if (J2.addCorrelationId(Q, B), this.config.clientCredentials.clientSecret) J2.addClientSecret(Q, this.config.clientCredentials.clientSecret);
            let G = this.config.clientCredentials.clientAssertion;
            if (G) J2.addClientAssertion(Q, await lC(G.assertion, this.config.authOptions.clientId, A.resourceRequestUri)), J2.addClientAssertionType(Q, G.assertionType);
            if (!lZ.isEmptyObj(A.claims) || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) J2.addClaims(Q, A.claims, this.config.authOptions.clientCapabilities);
            if (this.config.systemOptions.preventCorsPreflight && A.username) J2.addCcsUpn(Q, A.username);
            return CF.mapToQueryString(Q)
        }
    }
});

