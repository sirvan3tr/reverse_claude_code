var vnQ = U((xnQ) => {
    Object.defineProperty(xnQ, "__esModule", {
        value: !0
    });
    xnQ.getRuntimeConfig = void 0;
    var pE8 = XZ(),
        cE8 = pE8.__importDefault(giQ()),
        Wu1 = CY(),
        jnQ = MAA(),
        TnQ = yh(),
        SrA = AW(),
        lE8 = bG(),
        iE8 = vh(),
        PnQ = rD(),
        C1A = MU(),
        SnQ = QN(),
        nE8 = kh(),
        aE8 = Vy(),
        oE8 = _nQ(),
        rE8 = z1A(),
        sE8 = gh(),
        tE8 = z1A(),
        eE8 = (A) => {
            (0, tE8.emitWarningIfUnsupportedVersion)(process.version);
            let Q = (0, sE8.resolveDefaultsModeConfig)(A),
                B = () => Q().then(rE8.loadConfigsForDefaultMode),
                G = (0, oE8.getRuntimeConfig)(A);
            (0, Wu1.emitWarningIfUnsupportedVersion)(process.version);
            let Z = {
                profile: A?.profile,
                logger: G.logger
            };
            return {
                ...G,
                ...A,
                runtime: "node",
                defaultsMode: Q,
                authSchemePreference: A?.authSchemePreference ?? (0, C1A.loadConfig)(Wu1.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, Z),
                bodyLengthChecker: A?.bodyLengthChecker ?? nE8.calculateBodyLength,
                credentialDefaultProvider: A?.credentialDefaultProvider ?? jnQ.defaultProvider,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? (0, TnQ.createDefaultUserAgentProvider)({
                    serviceId: G.serviceId,
                    clientVersion: cE8.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Y) => Y.getIdentityProvider("aws.auth#sigv4") || (async (J) => await (0, jnQ.defaultProvider)(J?.__config || {})()),
                    signer: new Wu1.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (Y) => Y.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new lE8.NoAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? (0, C1A.loadConfig)(PnQ.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? (0, C1A.loadConfig)(SrA.NODE_REGION_CONFIG_OPTIONS, {
                    ...SrA.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...Z
                }),
                requestHandler: SnQ.NodeHttpHandler.create(A?.requestHandler ?? B),
                retryMode: A?.retryMode ?? (0, C1A.loadConfig)({
                    ...PnQ.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await B()).retryMode || aE8.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? iE8.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? SnQ.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? (0, C1A.loadConfig)(SrA.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, Z),
                useFipsEndpoint: A?.useFipsEndpoint ?? (0, C1A.loadConfig)(SrA.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, Z),
                userAgentAppId: A?.userAgentAppId ?? (0, C1A.loadConfig)(TnQ.NODE_APP_ID_CONFIG_OPTIONS, Z)
            }
        };
    xnQ.getRuntimeConfig = eE8
});
