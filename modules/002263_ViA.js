var ViA = U((BG6) => {
    var l76 = OU(),
        i76 = dwQ(),
        ZN = KK(),
        DUA = Ky(),
        n76 = LA("fs"),
        a76 = ({
            logger: A,
            signingName: Q
        } = {}) => async () => {
            if (A?.debug?.("@aws-sdk/token-providers - fromEnvSigningName"), !Q) throw new ZN.TokenProviderError("Please pass 'signingName' to compute environment variable key", {
                logger: A
            });
            let B = i76.getBearerTokenEnvKey(Q);
            if (!(B in process.env)) throw new ZN.TokenProviderError(`Token not present in '${B}' environment variable`, {
                logger: A
            });
            let G = {
                token: process.env[B]
            };
            return l76.setTokenFeature(G, "BEARER_SERVICE_ENV_VARS", "3"), G
        }, o76 = 300000, tP1 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.", r76 = async (A, Q = {}) => {
            let {
                SSOOIDCClient: B
            } = await Promise.resolve().then(() => l(sP1())), G = (Y) => Q.clientConfig?.[Y] ?? Q.parentClientConfig?.[Y];
            return new B(Object.assign({}, Q.clientConfig ?? {}, {
                region: A ?? Q.clientConfig?.region,
                logger: G("logger"),
                userAgentAppId: G("userAgentAppId")
            }))
        }, s76 = async (A, Q, B = {}) => {
            let {
                CreateTokenCommand: G
            } = await Promise.resolve().then(() => l(sP1()));
            return (await r76(Q, B)).send(new G({
                clientId: A.clientId,
                clientSecret: A.clientSecret,
                refreshToken: A.refreshToken,
                grantType: "refresh_token"
            }))
        }, iNQ = (A) => {
            if (A.expiration && A.expiration.getTime() < Date.now()) throw new ZN.TokenProviderError(`Token is expired. ${tP1}`, !1)
        }, FAA = (A, Q, B = !1) => {
            if (typeof Q > "u") throw new ZN.TokenProviderError(`Value not present for '${A}' in SSO Token${B?". Cannot refresh":""}. ${tP1}`, !1)
        }, {
            writeFile: t76
        } = n76.promises, e76 = (A, Q) => {
            let B = DUA.getSSOTokenFilepath(A),
                G = JSON.stringify(Q, null, 2);
            return t76(B, G)
        }, nNQ = new Date(0), aNQ = (A = {}) => async ({
            callerClientConfig: Q
        } = {}) => {
            let B = {
                ...A,
                parentClientConfig: {
                    ...Q,
                    ...A.parentClientConfig
                }
            };
            B.logger?.debug("@aws-sdk/token-providers - fromSso");
            let G = await DUA.parseKnownFiles(B),
                Z = DUA.getProfileName({
                    profile: B.profile ?? Q?.profile
                }),
                Y = G[Z];
            if (!Y) throw new ZN.TokenProviderError(`Profile '${Z}' could not be found in shared credentials file.`, !1);
            else if (!Y.sso_session) throw new ZN.TokenProviderError(`Profile '${Z}' is missing required property 'sso_session'.`);
            let J = Y.sso_session,
                I = (await DUA.loadSsoSessionData(B))[J];
            if (!I) throw new ZN.TokenProviderError(`Sso session '${J}' could not be found in shared credentials file.`, !1);
            for (let F of ["sso_start_url", "sso_region"])
                if (!I[F]) throw new ZN.TokenProviderError(`Sso session '${J}' is missing required property '${F}'.`, !1);
            I.sso_start_url;
            let W = I.sso_region,
                K;
            try {
                K = await DUA.getSSOTokenFromFile(J)
            } catch (F) {
                throw new ZN.TokenProviderError(`The SSO session token associated with profile=${Z} was not found or is invalid. ${tP1}`, !1)
            }
            FAA("accessToken", K.accessToken), FAA("expiresAt", K.expiresAt);
            let {
                accessToken: V,
                expiresAt: H
            } = K, D = {
                token: V,
                expiration: new Date(H)
            };
            if (D.expiration.getTime() - Date.now() > o76) return D;
            if (Date.now() - nNQ.getTime() < 30000) return iNQ(D), D;
            FAA("clientId", K.clientId, !0), FAA("clientSecret", K.clientSecret, !0), FAA("refreshToken", K.refreshToken, !0);
            try {
                nNQ.setTime(Date.now());
                let F = await s76(K, W, B);
                FAA("accessToken", F.accessToken), FAA("expiresIn", F.expiresIn);
                let E = new Date(Date.now() + F.expiresIn * 1000);
                try {
                    await e76(J, {
                        ...K,
                        accessToken: F.accessToken,
                        expiresAt: E.toISOString(),
                        refreshToken: F.refreshToken
                    })
                } catch (z) {}
                return {
                    token: F.accessToken,
                    expiration: E
                }
            } catch (F) {
                return iNQ(D), D
            }
        }, AG6 = ({
            token: A,
            logger: Q
        }) => async () => {
            if (Q?.debug("@aws-sdk/token-providers - fromStatic"), !A || !A.token) throw new ZN.TokenProviderError("Please pass a valid token to fromStatic", !1);
            return A
        }, QG6 = (A = {}) => ZN.memoize(ZN.chain(aNQ(A), async () => {
            throw new ZN.TokenProviderError("Could not load token from any providers", !1)
        }), (Q) => Q.expiration !== void 0 && Q.expiration.getTime() - Date.now() < 300000, (Q) => Q.expiration !== void 0);
    BG6.fromEnvSigningName = a76;
    BG6.fromSso = aNQ;
    BG6.fromStatic = AG6;
    BG6.nodeProvider = QG6
});
