function Za(A, Q, B = {}) {
    var G;
    let Z = {
            msalConfig: FT3(A, Q, B),
            cachedAccount: B.authenticationRecord ? RuB(B.authenticationRecord) : null,
            pluginConfiguration: fSB.generatePluginConfiguration(B),
            logger: (G = B.logger) !== null && G !== void 0 ? G : Vw
        },
        Y = new Map;
    async function J(R = {}) {
        let j = R.enableCae ? "CAE" : "default",
            P = Y.get(j);
        if (P) return Z.logger.getToken.info("Existing PublicClientApplication found in cache, returning it."), P;
        Z.logger.getToken.info(`Creating new PublicClientApplication with CAE ${R.enableCae?"enabled":"disabled"}.`);
        let b = R.enableCae ? Z.pluginConfiguration.cache.cachePluginCae : Z.pluginConfiguration.cache.cachePlugin;
        return Z.msalConfig.auth.clientCapabilities = R.enableCae ? ["cp1"] : void 0, P = new sRA(Object.assign(Object.assign({}, Z.msalConfig), {
            broker: {
                nativeBrokerPlugin: Z.pluginConfiguration.broker.nativeBrokerPlugin
            },
            cache: {
                cachePlugin: await b
            }
        })), Y.set(j, P), P
    }
    let X = new Map;
    async function I(R = {}) {
        let j = R.enableCae ? "CAE" : "default",
            P = X.get(j);
        if (P) return Z.logger.getToken.info("Existing ConfidentialClientApplication found in cache, returning it."), P;
        Z.logger.getToken.info(`Creating new ConfidentialClientApplication with CAE ${R.enableCae?"enabled":"disabled"}.`);
        let b = R.enableCae ? Z.pluginConfiguration.cache.cachePluginCae : Z.pluginConfiguration.cache.cachePlugin;
        return Z.msalConfig.auth.clientCapabilities = R.enableCae ? ["cp1"] : void 0, P = new eRA(Object.assign(Object.assign({}, Z.msalConfig), {
            broker: {
                nativeBrokerPlugin: Z.pluginConfiguration.broker.nativeBrokerPlugin
            },
            cache: {
                cachePlugin: await b
            }
        })), X.set(j, P), P
    }
    async function W(R, j, P = {}) {
        if (Z.cachedAccount === null) throw Z.logger.getToken.info("No cached account found in local state."), new Ju({
            scopes: j
        });
        if (P.claims) Z.cachedClaims = P.claims;
        let b = {
            account: Z.cachedAccount,
            scopes: j,
            claims: Z.cachedClaims
        };
        if (Z.pluginConfiguration.broker.isEnabled) {
            if (b.tokenQueryParameters || (b.tokenQueryParameters = {}), Z.pluginConfiguration.broker.enableMsaPassthrough) b.tokenQueryParameters.msal_request_type = "consumer_passthrough"
        }
        if (P.proofOfPossessionOptions) b.shrNonce = P.proofOfPossessionOptions.nonce, b.authenticationScheme = "pop", b.resourceRequestMethod = P.proofOfPossessionOptions.resourceRequestMethod, b.resourceRequestUri = P.proofOfPossessionOptions.resourceRequestUrl;
        Z.logger.getToken.info("Attempting to acquire token silently");
        try {
            return await R.acquireTokenSilent(b)
        } catch (S) {
            throw ABA(j, S, P)
        }
    }

    function K(R) {
        if (R === null || R === void 0 ? void 0 : R.tenantId) return Y00(R.tenantId, Z00(B));
        return Z.msalConfig.auth.authority
    }
    async function V(R, j, P, b) {
        var S, u;
        let g = null;
        try {
            g = await W(R, j, P)
        } catch (s) {
            if (s.name !== "AuthenticationRequiredError") throw s;
            if (P.disableAutomaticAuthentication) throw new Ju({
                scopes: j,
                getTokenOptions: P,
                message: "Automatic authentication has been disabled. You may call the authentication() method."
            })
        }
        if (g === null) try {
            g = await b()
        } catch (s) {
            throw ABA(j, s, P)
        }
        return oXA(j, g, P), Z.cachedAccount = (S = g === null || g === void 0 ? void 0 : g.account) !== null && S !== void 0 ? S : null, Z.logger.getToken.info(cH(j)), {
            token: g.accessToken,
            expiresOnTimestamp: g.expiresOn.getTime(),
            refreshAfterTimestamp: (u = g.refreshOn) === null || u === void 0 ? void 0 : u.getTime(),
            tokenType: g.tokenType
        }
    }
    async function H(R, j, P = {}) {
        var b;
        Z.logger.getToken.info("Attempting to acquire token using client secret"), Z.msalConfig.auth.clientSecret = j;
        let S = await I(P);
        try {
            let u = await S.acquireTokenByClientCredential({
                scopes: R,
                authority: K(P),
                azureRegion: o21(),
                claims: P === null || P === void 0 ? void 0 : P.claims
            });
            return oXA(R, u, P), Z.logger.getToken.info(cH(R)), {
                token: u.accessToken,
                expiresOnTimestamp: u.expiresOn.getTime(),
                refreshAfterTimestamp: (b = u.refreshOn) === null || b === void 0 ? void 0 : b.getTime(),
                tokenType: u.tokenType
            }
        } catch (u) {
            throw ABA(R, u, P)
        }
    }
    async function D(R, j, P = {}) {
        var b;
        Z.logger.getToken.info("Attempting to acquire token using client assertion"), Z.msalConfig.auth.clientAssertion = j;
        let S = await I(P);
        try {
            let u = await S.acquireTokenByClientCredential({
                scopes: R,
                authority: K(P),
                azureRegion: o21(),
                claims: P === null || P === void 0 ? void 0 : P.claims,
                clientAssertion: j
            });
            return oXA(R, u, P), Z.logger.getToken.info(cH(R)), {
                token: u.accessToken,
                expiresOnTimestamp: u.expiresOn.getTime(),
                refreshAfterTimestamp: (b = u.refreshOn) === null || b === void 0 ? void 0 : b.getTime(),
                tokenType: u.tokenType
            }
        } catch (u) {
            throw ABA(R, u, P)
        }
    }
    async function F(R, j, P = {}) {
        var b;
        Z.logger.getToken.info("Attempting to acquire token using client certificate"), Z.msalConfig.auth.clientCertificate = j;
        let S = await I(P);
        try {
            let u = await S.acquireTokenByClientCredential({
                scopes: R,
                authority: K(P),
                azureRegion: o21(),
                claims: P === null || P === void 0 ? void 0 : P.claims
            });
            return oXA(R, u, P), Z.logger.getToken.info(cH(R)), {
                token: u.accessToken,
                expiresOnTimestamp: u.expiresOn.getTime(),
                refreshAfterTimestamp: (b = u.refreshOn) === null || b === void 0 ? void 0 : b.getTime(),
                tokenType: u.tokenType
            }
        } catch (u) {
            throw ABA(R, u, P)
        }
    }
    async function E(R, j, P = {}) {
        Z.logger.getToken.info("Attempting to acquire token using device code");
        let b = await J(P);
        return V(b, R, P, () => {
            var S, u;
            let g = {
                    scopes: R,
                    cancel: (u = (S = P === null || P === void 0 ? void 0 : P.abortSignal) === null || S === void 0 ? void 0 : S.aborted) !== null && u !== void 0 ? u : !1,
                    deviceCodeCallback: j,
                    authority: K(P),
                    claims: P === null || P === void 0 ? void 0 : P.claims
                },
                s = b.acquireTokenByDeviceCode(g);
            if (P.abortSignal) P.abortSignal.addEventListener("abort", () => {
                g.cancel = !0
            });
            return s
        })
    }
    async function z(R, j, P, b = {}) {
        Z.logger.getToken.info("Attempting to acquire token using username and password");
        let S = await J(b);
        return V(S, R, b, () => {
            let u = {
                scopes: R,
                username: j,
                password: P,
                authority: K(b),
                claims: b === null || b === void 0 ? void 0 : b.claims
            };
            return S.acquireTokenByUsernamePassword(u)
        })
    }

    function $() {
        if (!Z.cachedAccount) return;
        return _uB(A, Z.cachedAccount)
    }
    async function L(R, j, P, b, S = {}) {
        Z.logger.getToken.info("Attempting to acquire token using authorization code");
        let u;
        if (b) Z.msalConfig.auth.clientSecret = b, u = await I(S);
        else u = await J(S);
        return V(u, R, S, () => {
            return u.acquireTokenByCode({
                scopes: R,
                redirectUri: j,
                code: P,
                authority: K(S),
                claims: S === null || S === void 0 ? void 0 : S.claims
            })
        })
    }
    async function N(R, j, P, b = {}) {
        var S;
        if (Vw.getToken.info("Attempting to acquire token on behalf of another user"), typeof P === "string") Vw.getToken.info("Using client secret for on behalf of flow"), Z.msalConfig.auth.clientSecret = P;
        else if (typeof P === "function") Vw.getToken.info("Using client assertion callback for on behalf of flow"), Z.msalConfig.auth.clientAssertion = P;
        else Vw.getToken.info("Using client certificate for on behalf of flow"), Z.msalConfig.auth.clientCertificate = P;
        let u = await I(b);
        try {
            let g = await u.acquireTokenOnBehalfOf({
                scopes: R,
                authority: K(b),
                claims: b.claims,
                oboAssertion: j
            });
            return oXA(R, g, b), Vw.getToken.info(cH(R)), {
                token: g.accessToken,
                expiresOnTimestamp: g.expiresOn.getTime(),
                refreshAfterTimestamp: (S = g.refreshOn) === null || S === void 0 ? void 0 : S.getTime(),
                tokenType: g.tokenType
            }
        } catch (g) {
            throw ABA(R, g, b)
        }
    }
    async function M(R, j = {}) {
        Vw.getToken.info("Attempting to acquire token interactively");
        let P = await J(j);
        async function b(u) {
            var g;
            Vw.verbose("Authentication will resume through the broker");
            let s = S();
            if (Z.pluginConfiguration.broker.parentWindowHandle) s.windowHandle = Buffer.from(Z.pluginConfiguration.broker.parentWindowHandle);
            else Vw.warning("Parent window handle is not specified for the broker. This may cause unexpected behavior. Please provide the parentWindowHandle.");
            if (Z.pluginConfiguration.broker.enableMsaPassthrough)((g = s.tokenQueryParameters) !== null && g !== void 0 ? g : s.tokenQueryParameters = {}).msal_request_type = "consumer_passthrough";
            if (u) s.prompt = "none", Vw.verbose("Attempting broker authentication using the default broker account");
            else Vw.verbose("Attempting broker authentication without the default broker account");
            if (j.proofOfPossessionOptions) s.shrNonce = j.proofOfPossessionOptions.nonce, s.authenticationScheme = "pop", s.resourceRequestMethod = j.proofOfPossessionOptions.resourceRequestMethod, s.resourceRequestUri = j.proofOfPossessionOptions.resourceRequestUrl;
            try {
                return await P.acquireTokenInteractive(s)
            } catch (c) {
                if (Vw.verbose(`Failed to authenticate through the broker: ${c.message}`), u) return b(!1);
                else throw c
            }
        }

        function S() {
            var u, g;
            return {
                openBrowser: async (s) => {
                    await (await Promise.resolve().then(() => (euB(), tuB))).default(s, {
                        wait: !0,
                        newInstance: !0
                    })
                },
                scopes: R,
                authority: K(j),
                claims: j === null || j === void 0 ? void 0 : j.claims,
                loginHint: j === null || j === void 0 ? void 0 : j.loginHint,
                errorTemplate: (u = j === null || j === void 0 ? void 0 : j.browserCustomizationOptions) === null || u === void 0 ? void 0 : u.errorMessage,
                successTemplate: (g = j === null || j === void 0 ? void 0 : j.browserCustomizationOptions) === null || g === void 0 ? void 0 : g.successMessage,
                prompt: (j === null || j === void 0 ? void 0 : j.loginHint) ? "login" : "select_account"
            }
        }
        return V(P, R, j, async () => {
            var u;
            let g = S();
            if (Z.pluginConfiguration.broker.isEnabled) return b((u = Z.pluginConfiguration.broker.useDefaultBrokerAccount) !== null && u !== void 0 ? u : !1);
            if (j.proofOfPossessionOptions) g.shrNonce = j.proofOfPossessionOptions.nonce, g.authenticationScheme = "pop", g.resourceRequestMethod = j.proofOfPossessionOptions.resourceRequestMethod, g.resourceRequestUri = j.proofOfPossessionOptions.resourceRequestUrl;
            return P.acquireTokenInteractive(g)
        })
    }
    return {
        getActiveAccount: $,
        getTokenByClientSecret: H,
        getTokenByClientAssertion: D,
        getTokenByClientCertificate: F,
        getTokenByDeviceCode: E,
        getTokenByUsernamePassword: z,
        getTokenByAuthorizationCode: L,
        getTokenOnBehalfOf: N,
        getTokenByInteractiveRequest: M
    }
}
