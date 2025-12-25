var KkB = O(() => {
    RB1();
    qRA();
    bXA();
    jQA();
    RY();
    vXA();
    MRA();
    oB1();
    pn();
    dn();
    OK();
    gXA();
    nn();
    cn();
    ZRA();
    PXA();
    ORA();
    mT();
    Lu();
    rB1();
    uB1();
    cB1();
    $u();
    DW(); /*! @azure/msal-common v15.13.1 2025-10-29 */
    mXA = class mXA extends Gz {
        constructor(A, Q) {
            super(A, Q)
        }
        async acquireToken(A) {
            this.performanceClient?.addQueueMeasurement(O0.RefreshTokenClientAcquireToken, A.correlationId);
            let Q = pN(),
                B = await D5(this.executeTokenRequest.bind(this), O0.RefreshTokenClientExecuteTokenRequest, this.logger, this.performanceClient, A.correlationId)(A, this.authority),
                G = B.headers?.[MY.X_MS_REQUEST_ID],
                Z = new CI(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.config.serializableCache, this.config.persistencePlugin);
            return Z.validateTokenResponse(B.body), D5(Z.handleServerTokenResponse.bind(Z), O0.HandleServerTokenResponse, this.logger, this.performanceClient, A.correlationId)(B.body, this.authority, Q, A, void 0, void 0, !0, A.forceCache, G)
        }
        async acquireTokenByRefreshToken(A) {
            if (!A) throw zZ(LQA);
            if (this.performanceClient?.addQueueMeasurement(O0.RefreshTokenClientAcquireTokenByRefreshToken, A.correlationId), !A.account) throw YQ(Du);
            if (this.cacheManager.isAppMetadataFOCI(A.account.environment)) try {
                return await D5(this.acquireTokenWithCachedRefreshToken.bind(this), O0.RefreshTokenClientAcquireTokenWithCachedRefreshToken, this.logger, this.performanceClient, A.correlationId)(A, !0)
            } catch (B) {
                let G = B instanceof cN && B.errorCode === an,
                    Z = B instanceof cC && B.errorCode === LMA.INVALID_GRANT_ERROR && B.subError === LMA.CLIENT_MISMATCH_ERROR;
                if (G || Z) return D5(this.acquireTokenWithCachedRefreshToken.bind(this), O0.RefreshTokenClientAcquireTokenWithCachedRefreshToken, this.logger, this.performanceClient, A.correlationId)(A, !1);
                else throw B
            }
            return D5(this.acquireTokenWithCachedRefreshToken.bind(this), O0.RefreshTokenClientAcquireTokenWithCachedRefreshToken, this.logger, this.performanceClient, A.correlationId)(A, !1)
        }
        async acquireTokenWithCachedRefreshToken(A, Q) {
            this.performanceClient?.addQueueMeasurement(O0.RefreshTokenClientAcquireTokenWithCachedRefreshToken, A.correlationId);
            let B = QkB(this.cacheManager.getRefreshToken.bind(this.cacheManager), O0.CacheManagerGetRefreshToken, this.logger, this.performanceClient, A.correlationId)(A.account, Q, A.correlationId, void 0, this.performanceClient);
            if (!B) throw nB1(an);
            if (B.expiresOn && fXA(B.expiresOn, A.refreshTokenExpirationOffsetSeconds || kw3)) throw this.performanceClient?.addFields({
                rtExpiresOnMs: Number(B.expiresOn)
            }, A.correlationId), nB1(LRA);
            let G = {
                ...A,
                refreshToken: B.secret,
                authenticationScheme: A.authenticationScheme || a3.BEARER,
                ccsCredential: {
                    credential: A.account.homeAccountId,
                    type: dC.HOME_ACCOUNT_ID
                }
            };
            try {
                return await D5(this.acquireToken.bind(this), O0.RefreshTokenClientAcquireToken, this.logger, this.performanceClient, A.correlationId)(G)
            } catch (Z) {
                if (Z instanceof cN) {
                    if (this.performanceClient?.addFields({
                            rtExpiresOnMs: Number(B.expiresOn)
                        }, A.correlationId), Z.subError === on) {
                        this.logger.verbose("acquireTokenWithRefreshToken: bad refresh token, removing from cache");
                        let Y = this.cacheManager.generateCredentialKey(B);
                        this.cacheManager.removeRefreshToken(Y, A.correlationId)
                    }
                }
                throw Z
            }
        }
        async executeTokenRequest(A, Q) {
            this.performanceClient?.addQueueMeasurement(O0.RefreshTokenClientExecuteTokenRequest, A.correlationId);
            let B = this.createTokenQueryParameters(A),
                G = B8.appendQueryString(Q.tokenEndpoint, B),
                Z = await D5(this.createTokenRequestBody.bind(this), O0.RefreshTokenClientCreateTokenRequestBody, this.logger, this.performanceClient, A.correlationId)(A),
                Y = this.createTokenRequestHeaders(A.ccsCredential),
                J = uXA(this.config.authOptions.clientId, A);
            return D5(this.executePostToTokenEndpoint.bind(this), O0.RefreshTokenClientExecutePostToTokenEndpoint, this.logger, this.performanceClient, A.correlationId)(G, Z, Y, J, A.correlationId, O0.RefreshTokenClientExecutePostToTokenEndpoint)
        }
        async createTokenRequestBody(A) {
            this.performanceClient?.addQueueMeasurement(O0.RefreshTokenClientCreateTokenRequestBody, A.correlationId);
            let Q = new Map;
            if (yQA(Q, A.embeddedClientId || A.tokenBodyParameters?.[iv] || this.config.authOptions.clientId), A.redirectUri) vQA(Q, A.redirectUri);
            if (xQA(Q, A.scopes, !0, this.config.authOptions.authority.options.OIDCOptions?.defaultScopes), HRA(Q, Yw.REFRESH_TOKEN_GRANT), fQA(Q), JRA(Q, this.config.libraryInfo), XRA(Q, this.config.telemetry.application), CRA(Q), this.serverTelemetryManager && !MB1(this.config)) zRA(Q, this.serverTelemetryManager);
            if (hA0(Q, A.refreshToken), this.config.clientCredentials.clientSecret) WRA(Q, this.config.clientCredentials.clientSecret);
            if (this.config.clientCredentials.clientAssertion) {
                let B = this.config.clientCredentials.clientAssertion;
                KRA(Q, await lC(B.assertion, this.config.authOptions.clientId, A.resourceRequestUri)), VRA(Q, B.assertionType)
            }
            if (A.authenticationScheme === a3.POP) {
                let B = new hQA(this.cryptoUtils, this.performanceClient),
                    G;
                if (!A.popKid) G = (await D5(B.generateCnf.bind(B), O0.PopTokenGenerateCnf, this.logger, this.performanceClient, A.correlationId)(A, this.logger)).reqCnfString;
                else G = this.cryptoUtils.encodeKid(A.popKid);
                FRA(Q, G)
            } else if (A.authenticationScheme === a3.SSH)
                if (A.sshJwk) ERA(Q, A.sshJwk);
                else throw zZ(Cu);
            if (!lZ.isEmptyObj(A.claims) || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) kQA(Q, A.claims, this.config.authOptions.clientCapabilities);
            if (this.config.systemOptions.preventCorsPreflight && A.ccsCredential) switch (A.ccsCredential.type) {
                case dC.HOME_ACCOUNT_ID:
                    try {
                        let B = cv(A.ccsCredential.credential);
                        wu(Q, B)
                    } catch (B) {
                        this.logger.verbose("Could not parse home account ID for CCS Header: " + B)
                    }
                    break;
                case dC.UPN:
                    ln(Q, A.ccsCredential.credential);
                    break
            }
            if (A.embeddedClientId) Nu(Q, this.config.authOptions.clientId, this.config.authOptions.redirectUri);
            if (A.tokenBodyParameters) qu(Q, A.tokenBodyParameters);
            return SQA(Q, A.correlationId, this.performanceClient), lv(Q)
        }
    }
});
