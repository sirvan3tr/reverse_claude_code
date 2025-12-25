var BuB = O(() => {
    p21();
    m21();
    QJ();
    qG();
    c21();
    e10(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    eRA = class eRA extends cQA {
        constructor(A) {
            super(A);
            let Q = !!this.config.auth.clientSecret,
                B = !!this.config.auth.clientAssertion,
                G = (!!this.config.auth.clientCertificate?.thumbprint || !!this.config.auth.clientCertificate?.thumbprintSha256) && !!this.config.auth.clientCertificate?.privateKey;
            if (this.appTokenProvider) return;
            if (Q && B || B && G || Q && G) throw YQ(EZ.invalidClientCredential);
            if (this.config.auth.clientSecret) {
                this.clientSecret = this.config.auth.clientSecret;
                return
            }
            if (this.config.auth.clientAssertion) {
                this.developerProvidedClientAssertion = this.config.auth.clientAssertion;
                return
            }
            if (!G) throw YQ(EZ.invalidClientCredential);
            else this.clientAssertion = this.config.auth.clientCertificate.thumbprintSha256 ? lT.fromCertificateWithSha256Thumbprint(this.config.auth.clientCertificate.thumbprintSha256, this.config.auth.clientCertificate.privateKey, this.config.auth.clientCertificate.x5c) : lT.fromCertificate(this.config.auth.clientCertificate.thumbprint, this.config.auth.clientCertificate.privateKey, this.config.auth.clientCertificate.x5c);
            this.appTokenProvider = void 0
        }
        SetAppTokenProvider(A) {
            this.appTokenProvider = A
        }
        async acquireTokenByClientCredential(A) {
            this.logger.info("acquireTokenByClientCredential called", A.correlationId);
            let Q;
            if (A.clientAssertion) Q = {
                assertion: await lC(A.clientAssertion, this.config.auth.clientId),
                assertionType: iC.JWT_BEARER_ASSERTION_TYPE
            };
            let B = await this.initializeBaseRequest(A),
                G = {
                    ...B,
                    scopes: B.scopes.filter((V) => !Qz.includes(V))
                },
                Z = {
                    ...A,
                    ...G,
                    clientAssertion: Q
                },
                J = new B8(Z.authority).getUrlComponents().PathSegments[0];
            if (Object.values(Zw).includes(J)) throw YQ(EZ.missingTenantIdError);
            let X = process.env[wkB],
                I;
            if (Z.azureRegion !== "DisableMsalForceRegion")
                if (!Z.azureRegion && X) I = X;
                else I = Z.azureRegion;
            let W = {
                    azureRegion: I,
                    environmentRegion: process.env[UkB]
                },
                K = this.initializeServerTelemetryManager(Mu.acquireTokenByClientCredential, Z.correlationId, Z.skipCache);
            try {
                let V = await this.createAuthority(Z.authority, Z.correlationId, W, A.azureCloudOptions),
                    H = await this.buildOauthClientConfiguration(V, Z.correlationId, "", K),
                    D = new lQA(H, this.appTokenProvider);
                return this.logger.verbose("Client credential client created", Z.correlationId), await D.acquireToken(Z)
            } catch (V) {
                if (V instanceof _6) V.setCorrelationId(Z.correlationId);
                throw K.cacheFailedRequest(V), V
            }
        }
        async acquireTokenOnBehalfOf(A) {
            this.logger.info("acquireTokenOnBehalfOf called", A.correlationId);
            let Q = {
                ...A,
                ...await this.initializeBaseRequest(A)
            };
            try {
                let B = await this.createAuthority(Q.authority, Q.correlationId, void 0, A.azureCloudOptions),
                    G = await this.buildOauthClientConfiguration(B, Q.correlationId, "", void 0),
                    Z = new tRA(G);
                return this.logger.verbose("On behalf of client created", Q.correlationId), await Z.acquireToken(Q)
            } catch (B) {
                if (B instanceof _6) B.setCorrelationId(Q.correlationId);
                throw B
            }
        }
    }
});

