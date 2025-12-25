var sLQ = U((oLQ) => {
    Object.defineProperty(oLQ, "__esModule", {
        value: !0
    });
    oLQ.getRuntimeConfig = void 0;
    var pZ6 = XZ(),
        cZ6 = pZ6.__importDefault(WLQ()),
        lLQ = CY(),
        iLQ = yh(),
        DiA = AW(),
        lZ6 = vh(),
        nLQ = rD(),
        EAA = MU(),
        aLQ = QN(),
        iZ6 = kh(),
        nZ6 = Vy(),
        aZ6 = cLQ(),
        oZ6 = EUA(),
        rZ6 = gh(),
        sZ6 = EUA(),
        tZ6 = (A) => {
            (0, sZ6.emitWarningIfUnsupportedVersion)(process.version);
            let Q = (0, rZ6.resolveDefaultsModeConfig)(A),
                B = () => Q().then(oZ6.loadConfigsForDefaultMode),
                G = (0, aZ6.getRuntimeConfig)(A);
            (0, lLQ.emitWarningIfUnsupportedVersion)(process.version);
            let Z = {
                profile: A?.profile,
                logger: G.logger
            };
            return {
                ...G,
                ...A,
                runtime: "node",
                defaultsMode: Q,
                authSchemePreference: A?.authSchemePreference ?? (0, EAA.loadConfig)(lLQ.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, Z),
                bodyLengthChecker: A?.bodyLengthChecker ?? iZ6.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? (0, iLQ.createDefaultUserAgentProvider)({
                    serviceId: G.serviceId,
                    clientVersion: cZ6.default.version
                }),
                maxAttempts: A?.maxAttempts ?? (0, EAA.loadConfig)(nLQ.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? (0, EAA.loadConfig)(DiA.NODE_REGION_CONFIG_OPTIONS, {
                    ...DiA.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...Z
                }),
                requestHandler: aLQ.NodeHttpHandler.create(A?.requestHandler ?? B),
                retryMode: A?.retryMode ?? (0, EAA.loadConfig)({
                    ...nLQ.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await B()).retryMode || nZ6.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? lZ6.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? aLQ.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? (0, EAA.loadConfig)(DiA.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, Z),
                useFipsEndpoint: A?.useFipsEndpoint ?? (0, EAA.loadConfig)(DiA.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, Z),
                userAgentAppId: A?.userAgentAppId ?? (0, EAA.loadConfig)(iLQ.NODE_APP_ID_CONFIG_OPTIONS, Z)
            }
        };
    oLQ.getRuntimeConfig = tZ6
});
