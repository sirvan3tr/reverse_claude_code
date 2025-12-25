var zNQ = U((FNQ) => {
    Object.defineProperty(FNQ, "__esModule", {
        value: !0
    });
    FNQ.getRuntimeConfig = void 0;
    var m36 = XZ(),
        d36 = m36.__importDefault(GiA()),
        KNQ = CY(),
        VNQ = yh(),
        IiA = AW(),
        p36 = vh(),
        HNQ = rD(),
        DAA = MU(),
        DNQ = QN(),
        c36 = kh(),
        l36 = Vy(),
        i36 = JNQ(),
        n36 = FC(),
        a36 = gh(),
        o36 = FC(),
        r36 = (A) => {
            (0, o36.emitWarningIfUnsupportedVersion)(process.version);
            let Q = (0, a36.resolveDefaultsModeConfig)(A),
                B = () => Q().then(n36.loadConfigsForDefaultMode),
                G = (0, i36.getRuntimeConfig)(A);
            (0, KNQ.emitWarningIfUnsupportedVersion)(process.version);
            let Z = {
                profile: A?.profile,
                logger: G.logger
            };
            return {
                ...G,
                ...A,
                runtime: "node",
                defaultsMode: Q,
                authSchemePreference: A?.authSchemePreference ?? (0, DAA.loadConfig)(KNQ.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, Z),
                bodyLengthChecker: A?.bodyLengthChecker ?? c36.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? (0, VNQ.createDefaultUserAgentProvider)({
                    serviceId: G.serviceId,
                    clientVersion: d36.default.version
                }),
                maxAttempts: A?.maxAttempts ?? (0, DAA.loadConfig)(HNQ.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? (0, DAA.loadConfig)(IiA.NODE_REGION_CONFIG_OPTIONS, {
                    ...IiA.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...Z
                }),
                requestHandler: DNQ.NodeHttpHandler.create(A?.requestHandler ?? B),
                retryMode: A?.retryMode ?? (0, DAA.loadConfig)({
                    ...HNQ.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await B()).retryMode || l36.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? p36.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? DNQ.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? (0, DAA.loadConfig)(IiA.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, Z),
                useFipsEndpoint: A?.useFipsEndpoint ?? (0, DAA.loadConfig)(IiA.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, Z),
                userAgentAppId: A?.userAgentAppId ?? (0, DAA.loadConfig)(VNQ.NODE_APP_ID_CONFIG_OPTIONS, Z)
            }
        };
    FNQ.getRuntimeConfig = r36
});
