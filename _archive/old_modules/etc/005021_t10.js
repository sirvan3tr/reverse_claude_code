var t10 = O(() => {
    qG(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    rRA = class rRA extends Gz {
        constructor(A) {
            super(A)
        }
        async acquireToken(A) {
            let Q = await this.getDeviceCode(A);
            A.deviceCodeCallback(Q);
            let B = eY.nowSeconds(),
                G = await this.acquireTokenWithDeviceCode(A, Q),
                Z = new CI(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.config.serializableCache, this.config.persistencePlugin);
            return Z.validateTokenResponse(G), Z.handleServerTokenResponse(G, this.authority, B, A)
        }
        async getDeviceCode(A) {
            let Q = this.createExtraQueryParameters(A),
                B = B8.appendQueryString(this.authority.deviceCodeEndpoint, Q),
                G = this.createQueryString(A),
                Z = this.createTokenRequestHeaders(),
                Y = {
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
            return this.executePostRequestToDeviceCodeEndpoint(B, G, Z, Y, A.correlationId)
        }
        createExtraQueryParameters(A) {
            let Q = new Map;
            if (A.extraQueryParameters) J2.addExtraQueryParameters(Q, A.extraQueryParameters);
            return CF.mapToQueryString(Q)
        }
        async executePostRequestToDeviceCodeEndpoint(A, Q, B, G, Z) {
            let {
                body: {
                    user_code: Y,
                    device_code: J,
                    verification_uri: X,
                    expires_in: I,
                    interval: W,
                    message: K
                }
            } = await this.sendPostRequest(G, A, {
                body: Q,
                headers: B
            }, Z);
            return {
                userCode: Y,
                deviceCode: J,
                verificationUri: X,
                expiresIn: I,
                interval: W,
                message: K
            }
        }
        createQueryString(A) {
            let Q = new Map;
            if (J2.addScopes(Q, A.scopes), J2.addClientId(Q, this.config.authOptions.clientId), A.extraQueryParameters) J2.addExtraQueryParameters(Q, A.extraQueryParameters);
            if (A.claims || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) J2.addClaims(Q, A.claims, this.config.authOptions.clientCapabilities);
            return CF.mapToQueryString(Q)
        }
        continuePolling(A, Q, B) {
            if (B) throw this.logger.error("Token request cancelled by setting DeviceCodeRequest.cancel = true"), YQ(EZ.deviceCodePollingCancelled);
            else if (Q && Q < A && eY.nowSeconds() > Q) throw this.logger.error(`User defined timeout for device code polling reached. The timeout was set for ${Q}`), YQ(EZ.userTimeoutReached);
            else if (eY.nowSeconds() > A) {
                if (Q) this.logger.verbose(`User specified timeout ignored as the device code has expired before the timeout elapsed. The user specified timeout was set for ${Q}`);
                throw this.logger.error(`Device code expired. Expiration time of device code was ${A}`), YQ(EZ.deviceCodeExpired)
            }
            return !0
        }
        async acquireTokenWithDeviceCode(A, Q) {
            let B = this.createTokenQueryParameters(A),
                G = B8.appendQueryString(this.authority.tokenEndpoint, B),
                Z = this.createTokenRequestBody(A, Q),
                Y = this.createTokenRequestHeaders(),
                J = A.timeout ? eY.nowSeconds() + A.timeout : void 0,
                X = eY.nowSeconds() + Q.expiresIn,
                I = Q.interval * 1000;
            while (this.continuePolling(X, J, A.cancel)) {
                let W = {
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
                    K = await this.executePostToTokenEndpoint(G, Z, Y, W, A.correlationId);
                if (K.body && K.body.error)
                    if (K.body.error === c0.AUTHORIZATION_PENDING) this.logger.info("Authorization pending. Continue polling."), await eY.delay(I);
                    else throw this.logger.info("Unexpected error in polling from the server"), Pe1(OXA.postRequestFailed, K.body.error);
                else return this.logger.verbose("Authorization completed successfully. Polling stopped."), K.body
            }
            throw this.logger.error("Polling stopped for unknown reasons."), YQ(EZ.deviceCodeUnknownError)
        }
        createTokenRequestBody(A, Q) {
            let B = new Map;
            J2.addScopes(B, A.scopes), J2.addClientId(B, this.config.authOptions.clientId), J2.addGrantType(B, Yw.DEVICE_CODE_GRANT), J2.addDeviceCode(B, Q.deviceCode);
            let G = A.correlationId || this.config.cryptoInterface.createNewGuid();
            if (J2.addCorrelationId(B, G), J2.addClientInfo(B), J2.addLibraryInfo(B, this.config.libraryInfo), J2.addApplicationTelemetry(B, this.config.telemetry.application), J2.addThrottling(B), this.serverTelemetryManager) J2.addServerTelemetry(B, this.serverTelemetryManager);
            if (!lZ.isEmptyObj(A.claims) || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) J2.addClaims(B, A.claims, this.config.authOptions.clientCapabilities);
            return CF.mapToQueryString(B)
        }
    }
});
