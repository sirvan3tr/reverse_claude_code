var zx1 = U((rV6) => {
    var Ex1 = Ky(),
        _UA = KK(),
        ph = OU(),
        kV6 = aS1(),
        bV6 = (A, Q, B) => {
            let G = {
                EcsContainer: async (Z) => {
                    let {
                        fromHttp: Y
                    } = await Promise.resolve().then(() => l(QiA())), {
                        fromContainerMetadata: J
                    } = await Promise.resolve().then(() => l(HAA()));
                    return B?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer"), async () => _UA.chain(Y(Z ?? {}), J(Z))().then(Fx1)
                },
                Ec2InstanceMetadata: async (Z) => {
                    B?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
                    let {
                        fromInstanceMetadata: Y
                    } = await Promise.resolve().then(() => l(HAA()));
                    return async () => Y(Z)().then(Fx1)
                },
                Environment: async (Z) => {
                    B?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
                    let {
                        fromEnv: Y
                    } = await Promise.resolve().then(() => l(slA()));
                    return async () => Y(Z)().then(Fx1)
                }
            };
            if (A in G) return G[A];
            else throw new _UA.CredentialsProviderError(`Unsupported credential source in profile ${Q}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
                logger: B
            })
        },
        Fx1 = (A) => ph.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"),
        fV6 = (A, {
            profile: Q = "default",
            logger: B
        } = {}) => {
            return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (hV6(A, {
                profile: Q,
                logger: B
            }) || gV6(A, {
                profile: Q,
                logger: B
            }))
        },
        hV6 = (A, {
            profile: Q,
            logger: B
        }) => {
            let G = typeof A.source_profile === "string" && typeof A.credential_source > "u";
            if (G) B?.debug?.(`    ${Q} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
            return G
        },
        gV6 = (A, {
            profile: Q,
            logger: B
        }) => {
            let G = typeof A.credential_source === "string" && typeof A.source_profile > "u";
            if (G) B?.debug?.(`    ${Q} isCredentialSourceProfile credential_source=${A.credential_source}`);
            return G
        },
        uV6 = async (A, Q, B, G = {}, Z) => {
            B.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
            let Y = Q[A],
                {
                    source_profile: J,
                    region: X
                } = Y;
            if (!B.roleAssumer) {
                let {
                    getDefaultRoleAssumer: W
                } = await Promise.resolve().then(() => l(piA()));
                B.roleAssumer = W({
                    ...B.clientConfig,
                    credentialProviderLogger: B.logger,
                    parentClientConfig: {
                        ...B?.parentClientConfig,
                        region: X ?? B?.parentClientConfig?.region
                    }
                }, B.clientPlugins)
            }
            if (J && J in G) throw new _UA.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${Ex1.getProfileName(B)}. Profiles visited: ` + Object.keys(G).join(", "), {
                logger: B.logger
            });
            B.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${J?`source_profile=[${J}]`:`profile=[${A}]`}`);
            let I = J ? Z(J, Q, B, {
                ...G,
                [J]: !0
            }, D_Q(Q[J] ?? {})) : (await bV6(Y.credential_source, A, B.logger)(B))();
            if (D_Q(Y)) return I.then((W) => ph.setCredentialFeature(W, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
            else {
                let W = {
                        RoleArn: Y.role_arn,
                        RoleSessionName: Y.role_session_name || `aws-sdk-js-${Date.now()}`,
                        ExternalId: Y.external_id,
                        DurationSeconds: parseInt(Y.duration_seconds || "3600", 10)
                    },
                    {
                        mfa_serial: K
                    } = Y;
                if (K) {
                    if (!B.mfaCodeProvider) throw new _UA.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
                        logger: B.logger,
                        tryNextLink: !1
                    });
                    W.SerialNumber = K, W.TokenCode = await B.mfaCodeProvider(K)
                }
                let V = await I;
                return B.roleAssumer(V, W).then((H) => ph.setCredentialFeature(H, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"))
            }
        }, D_Q = (A) => {
            return !A.role_arn && !!A.credential_source
        }, mV6 = (A) => {
            return Boolean(A && A.login_session)
        }, dV6 = async (A, Q) => {
            let B = await kV6.fromLoginCredentials({
                ...Q,
                profile: A
            })();
            return ph.setCredentialFeature(B, "CREDENTIALS_PROFILE_LOGIN", "AC")
        }, pV6 = (A) => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", cV6 = async (A, Q) => Promise.resolve().then(() => l(ciA())).then(({
            fromProcess: B
        }) => B({
            ...A,
            profile: Q
        })().then((G) => ph.setCredentialFeature(G, "CREDENTIALS_PROFILE_PROCESS", "v"))), lV6 = async (A, Q, B = {}) => {
            let {
                fromSSO: G
            } = await Promise.resolve().then(() => l(PiA()));
            return G({
                profile: A,
                logger: B.logger,
                parentClientConfig: B.parentClientConfig,
                clientConfig: B.clientConfig
            })().then((Z) => {
                if (Q.sso_session) return ph.setCredentialFeature(Z, "CREDENTIALS_PROFILE_SSO", "r");
                else return ph.setCredentialFeature(Z, "CREDENTIALS_PROFILE_SSO_LEGACY", "t")
            })
        }, iV6 = (A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), F_Q = (A) => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, E_Q = async (A, Q) => {
            Q?.logger?.debug("@aws-sdk/credential-provider-ini - resolveStaticCredentials");
            let B = {
                accessKeyId: A.aws_access_key_id,
                secretAccessKey: A.aws_secret_access_key,
                sessionToken: A.aws_session_token,
                ...A.aws_credential_scope && {
                    credentialScope: A.aws_credential_scope
                },
                ...A.aws_account_id && {
                    accountId: A.aws_account_id
                }
            };
            return ph.setCredentialFeature(B, "CREDENTIALS_PROFILE", "n")
        }, nV6 = (A) => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, aV6 = async (A, Q) => Promise.resolve().then(() => l(RUA())).then(({
            fromTokenFile: B
        }) => B({
            webIdentityTokenFile: A.web_identity_token_file,
            roleArn: A.role_arn,
            roleSessionName: A.role_session_name,
            roleAssumerWithWebIdentity: Q.roleAssumerWithWebIdentity,
            logger: Q.logger,
            parentClientConfig: Q.parentClientConfig
        })().then((G) => ph.setCredentialFeature(G, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), z_Q = async (A, Q, B, G = {}, Z = !1) => {
            let Y = Q[A];
            if (Object.keys(G).length > 0 && F_Q(Y)) return E_Q(Y, B);
            if (Z || fV6(Y, {
                    profile: A,
                    logger: B.logger
                })) return uV6(A, Q, B, G, z_Q);
            if (F_Q(Y)) return E_Q(Y, B);
            if (nV6(Y)) return aV6(Y, B);
            if (pV6(Y)) return cV6(B, A);
            if (iV6(Y)) return await lV6(A, Y, B);
            if (mV6(Y)) return dV6(A, B);
            throw new _UA.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
                logger: B.logger
            })
        }, oV6 = (A = {}) => async ({
            callerClientConfig: Q
        } = {}) => {
            let B = {
                ...A,
                parentClientConfig: {
                    ...Q,
                    ...A.parentClientConfig
                }
            };
            B.logger?.debug("@aws-sdk/credential-provider-ini - fromIni");
            let G = await Ex1.parseKnownFiles(B);
            return z_Q(Ex1.getProfileName({
                profile: A.profile ?? Q?.profile
            }), G, B)
        };
    rV6.fromIni = oV6
});
