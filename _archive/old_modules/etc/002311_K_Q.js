var K_Q = U((I_Q) => {
    Object.defineProperty(I_Q, "__esModule", {
        value: !0
    });
    I_Q.fromTokenFile = void 0;
    var _V6 = OU(),
        jV6 = KK(),
        TV6 = Ky(),
        PV6 = LA("fs"),
        SV6 = Dx1(),
        X_Q = "AWS_WEB_IDENTITY_TOKEN_FILE",
        xV6 = "AWS_ROLE_ARN",
        yV6 = "AWS_ROLE_SESSION_NAME",
        vV6 = (A = {}) => async (Q) => {
            A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
            let B = A?.webIdentityTokenFile ?? process.env[X_Q],
                G = A?.roleArn ?? process.env[xV6],
                Z = A?.roleSessionName ?? process.env[yV6];
            if (!B || !G) throw new jV6.CredentialsProviderError("Web identity configuration not specified", {
                logger: A.logger
            });
            let Y = await (0, SV6.fromWebToken)({
                ...A,
                webIdentityToken: TV6.externalDataInterceptor?.getTokenRecord?.()[B] ?? (0, PV6.readFileSync)(B, {
                    encoding: "ascii"
                }),
                roleArn: G,
                roleSessionName: Z
            })(Q);
            if (B === process.env[X_Q])(0, _V6.setCredentialFeature)(Y, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
            return Y
        };
    I_Q.fromTokenFile = vV6
});
