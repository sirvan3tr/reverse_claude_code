var JjQ = U((ZjQ) => {
    Object.defineProperty(ZjQ, "__esModule", {
        value: !0
    });
    ZjQ.getRuntimeConfig = void 0;
    var bH6 = XZ(),
        fH6 = bH6.__importDefault(uUQ()),
        Nx1 = CY(),
        hH6 = MAA(),
        AjQ = ViA(),
        QjQ = yh(),
        liA = AW(),
        gH6 = bG(),
        uH6 = vh(),
        BjQ = rD(),
        RAA = MU(),
        GjQ = QN(),
        mH6 = kh(),
        dH6 = Vy(),
        pH6 = e_Q(),
        cH6 = GUA(),
        lH6 = gh(),
        iH6 = GUA(),
        nH6 = (A) => {
            (0, iH6.emitWarningIfUnsupportedVersion)(process.version);
            let Q = (0, lH6.resolveDefaultsModeConfig)(A),
                B = () => Q().then(cH6.loadConfigsForDefaultMode),
                G = (0, pH6.getRuntimeConfig)(A);
            (0, Nx1.emitWarningIfUnsupportedVersion)(process.version);
            let Z = {
                profile: A?.profile,
                logger: G.logger,
                signingName: "bedrock"
            };
            return {
                ...G,
                ...A,
                runtime: "node",
                defaultsMode: Q,
                authSchemePreference: A?.authSchemePreference ?? (0, RAA.loadConfig)(Nx1.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, Z),
                bodyLengthChecker: A?.bodyLengthChecker ?? mH6.calculateBodyLength,
                credentialDefaultProvider: A?.credentialDefaultProvider ?? hH6.defaultProvider,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? (0, QjQ.createDefaultUserAgentProvider)({
                    serviceId: G.serviceId,
                    clientVersion: fH6.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Y) => Y.getIdentityProvider("aws.auth#sigv4"),
                    signer: new Nx1.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#httpBearerAuth",
                    identityProvider: (Y) => Y.getIdentityProvider("smithy.api#httpBearerAuth") || (async (J) => {
                        try {
                            return await (0, AjQ.fromEnvSigningName)({
                                signingName: "bedrock"
                            })()
                        } catch (X) {
                            return await (0, AjQ.nodeProvider)(J)(J)
                        }
                    }),
                    signer: new gH6.HttpBearerAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? (0, RAA.loadConfig)(BjQ.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? (0, RAA.loadConfig)(liA.NODE_REGION_CONFIG_OPTIONS, {
                    ...liA.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...Z
                }),
                requestHandler: GjQ.NodeHttpHandler.create(A?.requestHandler ?? B),
                retryMode: A?.retryMode ?? (0, RAA.loadConfig)({
                    ...BjQ.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await B()).retryMode || dH6.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? uH6.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? GjQ.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? (0, RAA.loadConfig)(liA.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, Z),
                useFipsEndpoint: A?.useFipsEndpoint ?? (0, RAA.loadConfig)(liA.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, Z),
                userAgentAppId: A?.userAgentAppId ?? (0, RAA.loadConfig)(QjQ.NODE_APP_ID_CONFIG_OPTIONS, Z)
            }
        };
    ZjQ.getRuntimeConfig = nH6
});
