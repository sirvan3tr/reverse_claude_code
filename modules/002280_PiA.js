var PiA = U((dJ6) => {
    var jj = KK(),
        TiA = Ky(),
        qOQ = OU(),
        uJ6 = ViA(),
        LOQ = (A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"),
        qUA = !1,
        NOQ = async ({
            ssoStartUrl: A,
            ssoSession: Q,
            ssoAccountId: B,
            ssoRegion: G,
            ssoRoleName: Z,
            ssoClient: Y,
            clientConfig: J,
            parentClientConfig: X,
            profile: I,
            filepath: W,
            configFilepath: K,
            ignoreCache: V,
            logger: H
        }) => {
            let D, F = "To refresh this SSO session run aws sso login with the corresponding profile.";
            if (Q) try {
                let g = await uJ6.fromSso({
                    profile: I,
                    filepath: W,
                    configFilepath: K,
                    ignoreCache: V
                })();
                D = {
                    accessToken: g.token,
                    expiresAt: new Date(g.expiration).toISOString()
                }
            } catch (g) {
                throw new jj.CredentialsProviderError(g.message, {
                    tryNextLink: qUA,
                    logger: H
                })
            } else try {
                D = await TiA.getSSOTokenFromFile(A)
            } catch (g) {
                throw new jj.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
                    tryNextLink: qUA,
                    logger: H
                })
            }
            if (new Date(D.expiresAt).getTime() - Date.now() <= 0) throw new jj.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
                tryNextLink: qUA,
                logger: H
            });
            let {
                accessToken: E
            } = D, {
                SSOClient: z,
                GetRoleCredentialsCommand: $
            } = await Promise.resolve().then(function() {
                return wOQ()
            }), L = Y || new z(Object.assign({}, J ?? {}, {
                logger: J?.logger ?? X?.logger,
                region: J?.region ?? G,
                userAgentAppId: J?.userAgentAppId ?? X?.userAgentAppId
            })), N;
            try {
                N = await L.send(new $({
                    accountId: B,
                    roleName: Z,
                    accessToken: E
                }))
            } catch (g) {
                throw new jj.CredentialsProviderError(g, {
                    tryNextLink: qUA,
                    logger: H
                })
            }
            let {
                roleCredentials: {
                    accessKeyId: M,
                    secretAccessKey: R,
                    sessionToken: j,
                    expiration: P,
                    credentialScope: b,
                    accountId: S
                } = {}
            } = N;
            if (!M || !R || !j || !P) throw new jj.CredentialsProviderError("SSO returns an invalid temporary credential.", {
                tryNextLink: qUA,
                logger: H
            });
            let u = {
                accessKeyId: M,
                secretAccessKey: R,
                sessionToken: j,
                expiration: new Date(P),
                ...b && {
                    credentialScope: b
                },
                ...S && {
                    accountId: S
                }
            };
            if (Q) qOQ.setCredentialFeature(u, "CREDENTIALS_SSO", "s");
            else qOQ.setCredentialFeature(u, "CREDENTIALS_SSO_LEGACY", "u");
            return u
        }, OOQ = (A, Q) => {
            let {
                sso_start_url: B,
                sso_account_id: G,
                sso_region: Z,
                sso_role_name: Y
            } = A;
            if (!B || !G || !Z || !Y) throw new jj.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
                tryNextLink: !1,
                logger: Q
            });
            return A
        }, mJ6 = (A = {}) => async ({
            callerClientConfig: Q
        } = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-sso - fromSSO");
            let {
                ssoStartUrl: B,
                ssoAccountId: G,
                ssoRegion: Z,
                ssoRoleName: Y,
                ssoSession: J
            } = A, {
                ssoClient: X
            } = A, I = TiA.getProfileName({
                profile: A.profile ?? Q?.profile
            });
            if (!B && !G && !Z && !Y && !J) {
                let K = (await TiA.parseKnownFiles(A))[I];
                if (!K) throw new jj.CredentialsProviderError(`Profile ${I} was not found.`, {
                    logger: A.logger
                });
                if (!LOQ(K)) throw new jj.CredentialsProviderError(`Profile ${I} is not configured with SSO credentials.`, {
                    logger: A.logger
                });
                if (K?.sso_session) {
                    let $ = (await TiA.loadSsoSessionData(A))[K.sso_session],
                        L = ` configurations in profile ${I} and sso-session ${K.sso_session}`;
                    if (Z && Z !== $.sso_region) throw new jj.CredentialsProviderError("Conflicting SSO region" + L, {
                        tryNextLink: !1,
                        logger: A.logger
                    });
                    if (B && B !== $.sso_start_url) throw new jj.CredentialsProviderError("Conflicting SSO start_url" + L, {
                        tryNextLink: !1,
                        logger: A.logger
                    });
                    K.sso_region = $.sso_region, K.sso_start_url = $.sso_start_url
                }
                let {
                    sso_start_url: V,
                    sso_account_id: H,
                    sso_region: D,
                    sso_role_name: F,
                    sso_session: E
                } = OOQ(K, A.logger);
                return NOQ({
                    ssoStartUrl: V,
                    ssoSession: E,
                    ssoAccountId: H,
                    ssoRegion: D,
                    ssoRoleName: F,
                    ssoClient: X,
                    clientConfig: A.clientConfig,
                    parentClientConfig: A.parentClientConfig,
                    profile: I,
                    filepath: A.filepath,
                    configFilepath: A.configFilepath,
                    ignoreCache: A.ignoreCache,
                    logger: A.logger
                })
            } else if (!B || !G || !Z || !Y) throw new jj.CredentialsProviderError('Incomplete configuration. The fromSSO() argument hash must include "ssoStartUrl", "ssoAccountId", "ssoRegion", "ssoRoleName"', {
                tryNextLink: !1,
                logger: A.logger
            });
            else return NOQ({
                ssoStartUrl: B,
                ssoSession: J,
                ssoAccountId: G,
                ssoRegion: Z,
                ssoRoleName: Y,
                ssoClient: X,
                clientConfig: A.clientConfig,
                parentClientConfig: A.parentClientConfig,
                profile: I,
                filepath: A.filepath,
                configFilepath: A.configFilepath,
                ignoreCache: A.ignoreCache,
                logger: A.logger
            })
        };
    dJ6.fromSSO = mJ6;
    dJ6.isSsoProfile = LOQ;
    dJ6.validateSsoProfile = OOQ
});
