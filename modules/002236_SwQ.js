var SwQ = U((TwQ) => {
    Object.defineProperty(TwQ, "__esModule", {
        value: !0
    });
    TwQ.fromHttp = void 0;
    var Z46 = XZ(),
        Y46 = OU(),
        J46 = QN(),
        _wQ = KK(),
        X46 = Z46.__importDefault(LA("fs/promises")),
        I46 = ZwQ(),
        jwQ = LwQ(),
        W46 = RwQ(),
        K46 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
        V46 = "http://169.254.170.2",
        H46 = "AWS_CONTAINER_CREDENTIALS_FULL_URI",
        D46 = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
        F46 = "AWS_CONTAINER_AUTHORIZATION_TOKEN",
        E46 = (A = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
            let Q, B = A.awsContainerCredentialsRelativeUri ?? process.env[K46],
                G = A.awsContainerCredentialsFullUri ?? process.env[H46],
                Z = A.awsContainerAuthorizationToken ?? process.env[F46],
                Y = A.awsContainerAuthorizationTokenFile ?? process.env[D46],
                J = A.logger?.constructor?.name === "NoOpLogger" || !A.logger?.warn ? console.warn : A.logger.warn.bind(A.logger);
            if (B && G) J("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri."), J("awsContainerCredentialsFullUri will take precedence.");
            if (Z && Y) J("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile."), J("awsContainerAuthorizationToken will take precedence.");
            if (G) Q = G;
            else if (B) Q = `${V46}${B}`;
            else throw new _wQ.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
                logger: A.logger
            });
            let X = new URL(Q);
            (0, I46.checkUrl)(X, A.logger);
            let I = J46.NodeHttpHandler.create({
                requestTimeout: A.timeout ?? 1000,
                connectionTimeout: A.timeout ?? 1000
            });
            return (0, W46.retryWrapper)(async () => {
                let W = (0, jwQ.createGetRequest)(X);
                if (Z) W.headers.Authorization = Z;
                else if (Y) W.headers.Authorization = (await X46.default.readFile(Y)).toString();
                try {
                    let K = await I.handle(W);
                    return (0, jwQ.getCredentials)(K.response).then((V) => (0, Y46.setCredentialFeature)(V, "CREDENTIALS_HTTP", "z"))
                } catch (K) {
                    throw new _wQ.CredentialsProviderError(String(K), {
                        logger: A.logger
                    })
                }
            }, A.maxRetries ?? 3, A.timeout ?? 1000)
        };
    TwQ.fromHttp = E46
});
