var QuB = O(() => {
    QJ();
    qG();
    p21();
    PRA();
    AuB();
    t10();
    aXA(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    sRA = class sRA extends cQA {
        constructor(A) {
            super(A);
            if (this.config.broker.nativeBrokerPlugin)
                if (this.config.broker.nativeBrokerPlugin.isBrokerAvailable) this.nativeBrokerPlugin = this.config.broker.nativeBrokerPlugin, this.nativeBrokerPlugin.setLogger(this.config.system.loggerOptions);
                else this.logger.warning("NativeBroker implementation was provided but the broker is unavailable.");
            this.skus = rn.makeExtraSkuString({
                libraryName: iC.MSAL_SKU,
                libraryVersion: iT
            })
        }
        async acquireTokenByDeviceCode(A) {
            this.logger.info("acquireTokenByDeviceCode called", A.correlationId);
            let Q = Object.assign(A, await this.initializeBaseRequest(A)),
                B = this.initializeServerTelemetryManager(Mu.acquireTokenByDeviceCode, Q.correlationId);
            try {
                let G = await this.createAuthority(Q.authority, Q.correlationId, void 0, A.azureCloudOptions),
                    Z = await this.buildOauthClientConfiguration(G, Q.correlationId, "", B),
                    Y = new rRA(Z);
                return this.logger.verbose("Device code client created", Q.correlationId), await Y.acquireToken(Q)
            } catch (G) {
                if (G instanceof _6) G.setCorrelationId(Q.correlationId);
                throw B.cacheFailedRequest(G), G
            }
        }
        async acquireTokenInteractive(A) {
            let Q = A.correlationId || this.cryptoProvider.createNewGuid();
            this.logger.trace("acquireTokenInteractive called", Q);
            let {
                openBrowser: B,
                successTemplate: G,
                errorTemplate: Z,
                windowHandle: Y,
                loopbackClient: J,
                ...X
            } = A;
            if (this.nativeBrokerPlugin) {
                let D = {
                    ...X,
                    clientId: this.config.auth.clientId,
                    scopes: A.scopes || Qz,
                    redirectUri: A.redirectUri || "",
                    authority: A.authority || this.config.auth.authority,
                    correlationId: Q,
                    extraParameters: {
                        ...X.extraQueryParameters,
                        ...X.tokenQueryParameters,
                        [PQA.X_CLIENT_EXTRA_SKU]: this.skus
                    },
                    accountId: X.account?.nativeAccountId
                };
                return this.nativeBrokerPlugin.acquireTokenInteractive(D, Y)
            }
            if (A.redirectUri) {
                if (!this.config.broker.nativeBrokerPlugin) throw aJ.createRedirectUriNotSupportedError();
                A.redirectUri = ""
            }
            let {
                verifier: I,
                challenge: W
            } = await this.cryptoProvider.generatePkceCodes(), K = J || new s10, V = {}, H = null;
            try {
                let D = K.listenForAuthCode(G, Z).then((N) => {
                        V = N
                    }).catch((N) => {
                        H = N
                    }),
                    F = await this.waitForRedirectUri(K),
                    E = {
                        ...X,
                        correlationId: Q,
                        scopes: A.scopes || Qz,
                        redirectUri: F,
                        responseMode: mv.QUERY,
                        codeChallenge: W,
                        codeChallengeMethod: VB1.S256
                    },
                    z = await this.getAuthCodeUrl(E);
                if (await B(z), await D, H) throw H;
                if (V.error) throw new cC(V.error, V.error_description, V.suberror);
                else if (!V.code) throw aJ.createNoAuthCodeInResponseError();
                let $ = V.client_info,
                    L = {
                        code: V.code,
                        codeVerifier: I,
                        clientInfo: $ || c0.EMPTY_STRING,
                        ...E
                    };
                return await this.acquireTokenByCode(L)
            } finally {
                K.closeServer()
            }
        }
        async acquireTokenSilent(A) {
            let Q = A.correlationId || this.cryptoProvider.createNewGuid();
            if (this.logger.trace("acquireTokenSilent called", Q), this.nativeBrokerPlugin) {
                let B = {
                    ...A,
                    clientId: this.config.auth.clientId,
                    scopes: A.scopes || Qz,
                    redirectUri: A.redirectUri || "",
                    authority: A.authority || this.config.auth.authority,
                    correlationId: Q,
                    extraParameters: {
                        ...A.tokenQueryParameters,
                        [PQA.X_CLIENT_EXTRA_SKU]: this.skus
                    },
                    accountId: A.account.nativeAccountId,
                    forceRefresh: A.forceRefresh || !1
                };
                return this.nativeBrokerPlugin.acquireTokenSilent(B)
            }
            if (A.redirectUri) {
                if (!this.config.broker.nativeBrokerPlugin) throw aJ.createRedirectUriNotSupportedError();
                A.redirectUri = ""
            }
            return super.acquireTokenSilent(A)
        }
        async signOut(A) {
            if (this.nativeBrokerPlugin && A.account.nativeAccountId) {
                let Q = {
                    clientId: this.config.auth.clientId,
                    accountId: A.account.nativeAccountId,
                    correlationId: A.correlationId || this.cryptoProvider.createNewGuid()
                };
                await this.nativeBrokerPlugin.signOut(Q)
            }
            await this.getTokenCache().removeAccount(A.account, A.correlationId)
        }
        async getAllAccounts() {
            if (this.nativeBrokerPlugin) {
                let A = this.cryptoProvider.createNewGuid();
                return this.nativeBrokerPlugin.getAllAccounts(this.config.auth.clientId, A)
            }
            return this.getTokenCache().getAllAccounts()
        }
        async waitForRedirectUri(A) {
            return new Promise((Q, B) => {
                let G = 0,
                    Z = setInterval(() => {
                        if (B21.TIMEOUT_MS / B21.INTERVAL_MS < G) {
                            clearInterval(Z), B(aJ.createLoopbackServerTimeoutError());
                            return
                        }
                        try {
                            let Y = A.getRedirectUri();
                            clearInterval(Z), Q(Y);
                            return
                        } catch (Y) {
                            if (Y instanceof _6 && Y.errorCode === _K.noLoopbackServerExists.code) {
                                G++;
                                return
                            }
                            clearInterval(Z), B(Y);
                            return
                        }
                    }, B21.INTERVAL_MS)
            })
        }
    }
});
