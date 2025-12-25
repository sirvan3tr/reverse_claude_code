var $RQ = U((zRQ) => {
    Object.defineProperty(zRQ, "__esModule", {
        value: !0
    });
    zRQ.getRuntimeConfig = void 0;
    var zW6 = XZ(),
        CW6 = zW6.__importDefault(GiA()),
        Gx1 = CY(),
        DRQ = yh(),
        giA = AW(),
        $W6 = bG(),
        UW6 = vh(),
        FRQ = rD(),
        UAA = MU(),
        ERQ = QN(),
        wW6 = kh(),
        qW6 = Vy(),
        NW6 = HRQ(),
        LW6 = FC(),
        OW6 = gh(),
        MW6 = FC(),
        RW6 = (A) => {
            (0, MW6.emitWarningIfUnsupportedVersion)(process.version);
            let Q = (0, OW6.resolveDefaultsModeConfig)(A),
                B = () => Q().then(LW6.loadConfigsForDefaultMode),
                G = (0, NW6.getRuntimeConfig)(A);
            (0, Gx1.emitWarningIfUnsupportedVersion)(process.version);
            let Z = {
                profile: A?.profile,
                logger: G.logger
            };
            return {
                ...G,
                ...A,
                runtime: "node",
                defaultsMode: Q,
                authSchemePreference: A?.authSchemePreference ?? (0, UAA.loadConfig)(Gx1.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, Z),
                bodyLengthChecker: A?.bodyLengthChecker ?? wW6.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? (0, DRQ.createDefaultUserAgentProvider)({
                    serviceId: G.serviceId,
                    clientVersion: CW6.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Y) => Y.getIdentityProvider("aws.auth#sigv4") || (async (J) => await A.credentialDefaultProvider(J?.__config || {})()),
                    signer: new Gx1.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (Y) => Y.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new $W6.NoAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? (0, UAA.loadConfig)(FRQ.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? (0, UAA.loadConfig)(giA.NODE_REGION_CONFIG_OPTIONS, {
                    ...giA.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...Z
                }),
                requestHandler: ERQ.NodeHttpHandler.create(A?.requestHandler ?? B),
                retryMode: A?.retryMode ?? (0, UAA.loadConfig)({
                    ...FRQ.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await B()).retryMode || qW6.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? UW6.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? ERQ.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? (0, UAA.loadConfig)(giA.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, Z),
                useFipsEndpoint: A?.useFipsEndpoint ?? (0, UAA.loadConfig)(giA.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, Z),
                userAgentAppId: A?.userAgentAppId ?? (0, UAA.loadConfig)(DRQ.NODE_APP_ID_CONFIG_OPTIONS, Z)
            }
        };
    zRQ.getRuntimeConfig = RW6
});
