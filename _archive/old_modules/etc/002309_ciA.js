var ciA = U((qV6) => {
    var Hx1 = Ky(),
        Vx1 = KK(),
        EV6 = LA("child_process"),
        zV6 = LA("util"),
        CV6 = OU(),
        $V6 = (A, Q, B) => {
            if (Q.Version !== 1) throw Error(`Profile ${A} credential_process did not return Version 1.`);
            if (Q.AccessKeyId === void 0 || Q.SecretAccessKey === void 0) throw Error(`Profile ${A} credential_process returned invalid credentials.`);
            if (Q.Expiration) {
                let Y = new Date;
                if (new Date(Q.Expiration) < Y) throw Error(`Profile ${A} credential_process returned expired credentials.`)
            }
            let G = Q.AccountId;
            if (!G && B?.[A]?.aws_account_id) G = B[A].aws_account_id;
            let Z = {
                accessKeyId: Q.AccessKeyId,
                secretAccessKey: Q.SecretAccessKey,
                ...Q.SessionToken && {
                    sessionToken: Q.SessionToken
                },
                ...Q.Expiration && {
                    expiration: new Date(Q.Expiration)
                },
                ...Q.CredentialScope && {
                    credentialScope: Q.CredentialScope
                },
                ...G && {
                    accountId: G
                }
            };
            return CV6.setCredentialFeature(Z, "CREDENTIALS_PROCESS", "w"), Z
        },
        UV6 = async (A, Q, B) => {
            let G = Q[A];
            if (Q[A]) {
                let Z = G.credential_process;
                if (Z !== void 0) {
                    let Y = zV6.promisify(Hx1.externalDataInterceptor?.getTokenRecord?.().exec ?? EV6.exec);
                    try {
                        let {
                            stdout: J
                        } = await Y(Z), X;
                        try {
                            X = JSON.parse(J.trim())
                        } catch {
                            throw Error(`Profile ${A} credential_process returned invalid JSON.`)
                        }
                        return $V6(A, X, Q)
                    } catch (J) {
                        throw new Vx1.CredentialsProviderError(J.message, {
                            logger: B
                        })
                    }
                } else throw new Vx1.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
                    logger: B
                })
            } else throw new Vx1.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
                logger: B
            })
        }, wV6 = (A = {}) => async ({
            callerClientConfig: Q
        } = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
            let B = await Hx1.parseKnownFiles(A);
            return UV6(Hx1.getProfileName({
                profile: A.profile ?? Q?.profile
            }), B, A.logger)
        };
    qV6.fromProcess = wV6
});
