var slA = U((gB6) => {
    var bB6 = OU(),
        fB6 = KK(),
        mUQ = "AWS_ACCESS_KEY_ID",
        dUQ = "AWS_SECRET_ACCESS_KEY",
        pUQ = "AWS_SESSION_TOKEN",
        cUQ = "AWS_CREDENTIAL_EXPIRATION",
        lUQ = "AWS_CREDENTIAL_SCOPE",
        iUQ = "AWS_ACCOUNT_ID",
        hB6 = (A) => async () => {
            A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
            let Q = process.env[mUQ],
                B = process.env[dUQ],
                G = process.env[pUQ],
                Z = process.env[cUQ],
                Y = process.env[lUQ],
                J = process.env[iUQ];
            if (Q && B) {
                let X = {
                    accessKeyId: Q,
                    secretAccessKey: B,
                    ...G && {
                        sessionToken: G
                    },
                    ...Z && {
                        expiration: new Date(Z)
                    },
                    ...Y && {
                        credentialScope: Y
                    },
                    ...J && {
                        accountId: J
                    }
                };
                return bB6.setCredentialFeature(X, "CREDENTIALS_ENV_VARS", "g"), X
            }
            throw new fB6.CredentialsProviderError("Unable to find environment variable credentials.", {
                logger: A?.logger
            })
        };
    gB6.ENV_ACCOUNT_ID = iUQ;
    gB6.ENV_CREDENTIAL_SCOPE = lUQ;
    gB6.ENV_EXPIRATION = cUQ;
    gB6.ENV_KEY = mUQ;
    gB6.ENV_SECRET = dUQ;
    gB6.ENV_SESSION = pUQ;
    gB6.fromEnv = hB6
});
