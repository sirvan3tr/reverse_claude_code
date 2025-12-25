var MAA = U((ZH6) => {
    var Cx1 = slA(),
        jUA = KK(),
        tV6 = Ky(),
        C_Q = "AWS_EC2_METADATA_DISABLED",
        eV6 = async (A) => {
            let {
                ENV_CMDS_FULL_URI: Q,
                ENV_CMDS_RELATIVE_URI: B,
                fromContainerMetadata: G,
                fromInstanceMetadata: Z
            } = await Promise.resolve().then(() => l(HAA()));
            if (process.env[B] || process.env[Q]) {
                A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
                let {
                    fromHttp: Y
                } = await Promise.resolve().then(() => l(QiA()));
                return jUA.chain(Y(A), G(A))
            }
            if (process.env[C_Q] && process.env[C_Q] !== "false") return async () => {
                throw new jUA.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
                    logger: A.logger
                })
            };
            return A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata"), Z(A)
        };

    function AH6(A, Q) {
        let B = QH6(A),
            G, Z, Y, J = async (X) => {
                if (X?.forceRefresh) return await B(X);
                if (Y?.expiration) {
                    if (Y?.expiration?.getTime() < Date.now()) Y = void 0
                }
                if (G) await G;
                else if (!Y || Q?.(Y))
                    if (Y) {
                        if (!Z) Z = B(X).then((I) => {
                            Y = I, Z = void 0
                        })
                    } else return G = B(X).then((I) => {
                        Y = I, G = void 0
                    }), J(X);
                return Y
            };
        return J
    }
    var QH6 = (A) => async (Q) => {
        let B;
        for (let G of A) try {
            return await G(Q)
        } catch (Z) {
            if (B = Z, Z?.tryNextLink) continue;
            throw Z
        }
        throw B
    }, $_Q = !1, BH6 = (A = {}) => AH6([async () => {
        if (A.profile ?? process.env[tV6.ENV_PROFILE]) {
            if (process.env[Cx1.ENV_KEY] && process.env[Cx1.ENV_SECRET]) {
                if (!$_Q)(A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn.bind(A.logger) : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`), $_Q = !0
            }
            throw new jUA.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
                logger: A.logger,
                tryNextLink: !0
            })
        }
        return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv"), Cx1.fromEnv(A)()
    }, async (Q) => {
        A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");
        let {
            ssoStartUrl: B,
            ssoAccountId: G,
            ssoRegion: Z,
            ssoRoleName: Y,
            ssoSession: J
        } = A;
        if (!B && !G && !Z && !Y && !J) throw new jUA.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
            logger: A.logger
        });
        let {
            fromSSO: X
        } = await Promise.resolve().then(() => l(PiA()));
        return X(A)(Q)
    }, async (Q) => {
        A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
        let {
            fromIni: B
        } = await Promise.resolve().then(() => l(zx1()));
        return B(A)(Q)
    }, async (Q) => {
        A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
        let {
            fromProcess: B
        } = await Promise.resolve().then(() => l(ciA()));
        return B(A)(Q)
    }, async (Q) => {
        A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
        let {
            fromTokenFile: B
        } = await Promise.resolve().then(() => l(RUA()));
        return B(A)(Q)
    }, async () => {
        return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider"), (await eV6(A))()
    }, async () => {
        throw new jUA.CredentialsProviderError("Could not load credentials from any providers", {
            tryNextLink: !1,
            logger: A.logger
        })
    }], U_Q), GH6 = (A) => A?.expiration !== void 0, U_Q = (A) => A?.expiration !== void 0 && A.expiration.getTime() - Date.now() < 300000;
    ZH6.credentialsTreatedAsExpired = U_Q;
    ZH6.credentialsWillNeedRefresh = GH6;
    ZH6.defaultProvider = BH6
});
