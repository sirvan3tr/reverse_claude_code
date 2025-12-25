var WkB = O(() => {
    qRA();
    bXA();
    jQA();
    RY();
    vXA();
    RB1();
    MRA();
    pn();
    OK();
    cn();
    oB1();
    nn();
    PXA();
    ZRA();
    dn();
    mT();
    Lu();
    rB1();
    uB1();
    DW();
    $u(); /*! @azure/msal-common v15.13.1 2025-10-29 */
    sB1 = class sB1 extends Gz {
        constructor(A, Q) {
            super(A, Q);
            this.includeRedirectUri = !0, this.oidcDefaultScopes = this.config.authOptions.authority.options.OIDCOptions?.defaultScopes
        }
        async acquireToken(A, Q) {
            if (this.performanceClient?.addQueueMeasurement(O0.AuthClientAcquireToken, A.correlationId), !A.code) throw YQ(VQA);
            let B = pN(),
                G = await D5(this.executeTokenRequest.bind(this), O0.AuthClientExecuteTokenRequest, this.logger, this.performanceClient, A.correlationId)(this.authority, A),
                Z = G.headers?.[MY.X_MS_REQUEST_ID],
                Y = new CI(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.config.serializableCache, this.config.persistencePlugin, this.performanceClient);
            return Y.validateTokenResponse(G.body), D5(Y.handleServerTokenResponse.bind(Y), O0.HandleServerTokenResponse, this.logger, this.performanceClient, A.correlationId)(G.body, this.authority, B, A, Q, void 0, void 0, void 0, Z)
        }
        getLogoutUri(A) {
            if (!A) throw zZ(OQA);
            let Q = this.createLogoutUrlQueryString(A);
            return B8.appendQueryString(this.authority.endSessionEndpoint, Q)
        }
        async executeTokenRequest(A, Q) {
            this.performanceClient?.addQueueMeasurement(O0.AuthClientExecuteTokenRequest, Q.correlationId);
            let B = this.createTokenQueryParameters(Q),
                G = B8.appendQueryString(A.tokenEndpoint, B),
                Z = await D5(this.createTokenRequestBody.bind(this), O0.AuthClientCreateTokenRequestBody, this.logger, this.performanceClient, Q.correlationId)(Q),
                Y = void 0;
            if (Q.clientInfo) try {
                let I = TXA(Q.clientInfo, this.cryptoUtils.base64Decode);
                Y = {
                    credential: `${I.uid}${Vu.CLIENT_INFO_SEPARATOR}${I.utid}`,
                    type: dC.HOME_ACCOUNT_ID
                }
            } catch (I) {
                this.logger.verbose("Could not parse client info for CCS Header: " + I)
            }
            let J = this.createTokenRequestHeaders(Y || Q.ccsCredential),
                X = uXA(this.config.authOptions.clientId, Q);
            return D5(this.executePostToTokenEndpoint.bind(this), O0.AuthorizationCodeClientExecutePostToTokenEndpoint, this.logger, this.performanceClient, Q.correlationId)(G, Z, J, X, Q.correlationId, O0.AuthorizationCodeClientExecutePostToTokenEndpoint)
        }
        async createTokenRequestBody(A) {
            this.performanceClient?.addQueueMeasurement(O0.AuthClientCreateTokenRequestBody, A.correlationId);
            let Q = new Map;
            if (yQA(Q, A.embeddedClientId || A.tokenBodyParameters?.[iv] || this.config.authOptions.clientId), !this.includeRedirectUri) {
                if (!A.redirectUri) throw zZ(UQA)
            } else vQA(Q, A.redirectUri);
            if (xQA(Q, A.scopes, !0, this.oidcDefaultScopes), fA0(Q, A.code), JRA(Q, this.config.libraryInfo), XRA(Q, this.config.telemetry.application), CRA(Q), this.serverTelemetryManager && !MB1(this.config)) zRA(Q, this.serverTelemetryManager);
            if (A.codeVerifier) gA0(Q, A.codeVerifier);
            if (this.config.clientCredentials.clientSecret) WRA(Q, this.config.clientCredentials.clientSecret);
            if (this.config.clientCredentials.clientAssertion) {
                let G = this.config.clientCredentials.clientAssertion;
                KRA(Q, await lC(G.assertion, this.config.authOptions.clientId, A.resourceRequestUri)), VRA(Q, G.assertionType)
            }
            if (HRA(Q, Yw.AUTHORIZATION_CODE_GRANT), fQA(Q), A.authenticationScheme === a3.POP) {
                let G = new hQA(this.cryptoUtils, this.performanceClient),
                    Z;
                if (!A.popKid) Z = (await D5(G.generateCnf.bind(G), O0.PopTokenGenerateCnf, this.logger, this.performanceClient, A.correlationId)(A, this.logger)).reqCnfString;
                else Z = this.cryptoUtils.encodeKid(A.popKid);
                FRA(Q, Z)
            } else if (A.authenticationScheme === a3.SSH)
                if (A.sshJwk) ERA(Q, A.sshJwk);
                else throw zZ(Cu);
            if (!lZ.isEmptyObj(A.claims) || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) kQA(Q, A.claims, this.config.authOptions.clientCapabilities);
            let B = void 0;
            if (A.clientInfo) try {
                let G = TXA(A.clientInfo, this.cryptoUtils.base64Decode);
                B = {
                    credential: `${G.uid}${Vu.CLIENT_INFO_SEPARATOR}${G.utid}`,
                    type: dC.HOME_ACCOUNT_ID
                }
            } catch (G) {
                this.logger.verbose("Could not parse client info for CCS Header: " + G)
            } else B = A.ccsCredential;
            if (this.config.systemOptions.preventCorsPreflight && B) switch (B.type) {
                case dC.HOME_ACCOUNT_ID:
                    try {
                        let G = cv(B.credential);
                        wu(Q, G)
                    } catch (G) {
                        this.logger.verbose("Could not parse home account ID for CCS Header: " + G)
                    }
                    break;
                case dC.UPN:
                    ln(Q, B.credential);
                    break
            }
            if (A.embeddedClientId) Nu(Q, this.config.authOptions.clientId, this.config.authOptions.redirectUri);
            if (A.tokenBodyParameters) qu(Q, A.tokenBodyParameters);
            if (A.enableSpaAuthorizationCode && (!A.tokenBodyParameters || !A.tokenBodyParameters[PB1])) qu(Q, {
                [PB1]: "1"
            });
            return SQA(Q, A.correlationId, this.performanceClient), lv(Q)
        }
        createLogoutUrlQueryString(A) {
            let Q = new Map;
            if (A.postLogoutRedirectUri) xA0(Q, A.postLogoutRedirectUri);
            if (A.correlationId) bQA(Q, A.correlationId);
            if (A.idTokenHint) yA0(Q, A.idTokenHint);
            if (A.state) IRA(Q, A.state);
            if (A.logoutHint) uA0(Q, A.logoutHint);
            if (A.extraQueryParameters) qu(Q, A.extraQueryParameters);
            if (this.config.authOptions.instanceAware) DRA(Q);
            return lv(Q, this.config.authOptions.encodeExtraQueryParams, A.extraQueryParameters)
        }
    }
});
