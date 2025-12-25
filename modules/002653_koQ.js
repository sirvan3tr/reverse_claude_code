var koQ = U((yoQ) => {
    Object.defineProperty(yoQ, "__esModule", {
        value: !0
    });
    yoQ.getRuntimeConfig = void 0;
    var Oq8 = XZ(),
        Mq8 = Oq8.__importDefault(naQ()),
        ToQ = CY(),
        Rq8 = MAA(),
        PoQ = yh(),
        mrA = AW(),
        _q8 = vh(),
        SoQ = rD(),
        w1A = MU(),
        xoQ = QN(),
        jq8 = kh(),
        Tq8 = Vy(),
        Pq8 = joQ(),
        Sq8 = RqA(),
        xq8 = gh(),
        yq8 = RqA(),
        vq8 = (A) => {
            (0, yq8.emitWarningIfUnsupportedVersion)(process.version);
            let Q = (0, xq8.resolveDefaultsModeConfig)(A),
                B = () => Q().then(Sq8.loadConfigsForDefaultMode),
                G = (0, Pq8.getRuntimeConfig)(A);
            (0, ToQ.emitWarningIfUnsupportedVersion)(process.version);
            let Z = {
                profile: A?.profile,
                logger: G.logger
            };
            return {
                ...G,
                ...A,
                runtime: "node",
                defaultsMode: Q,
                authSchemePreference: A?.authSchemePreference ?? (0, w1A.loadConfig)(ToQ.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, Z),
                bodyLengthChecker: A?.bodyLengthChecker ?? jq8.calculateBodyLength,
                credentialDefaultProvider: A?.credentialDefaultProvider ?? Rq8.defaultProvider,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? (0, PoQ.createDefaultUserAgentProvider)({
                    serviceId: G.serviceId,
                    clientVersion: Mq8.default.version
                }),
                maxAttempts: A?.maxAttempts ?? (0, w1A.loadConfig)(SoQ.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? (0, w1A.loadConfig)(mrA.NODE_REGION_CONFIG_OPTIONS, {
                    ...mrA.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...Z
                }),
                requestHandler: xoQ.NodeHttpHandler.create(A?.requestHandler ?? B),
                retryMode: A?.retryMode ?? (0, w1A.loadConfig)({
                    ...SoQ.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await B()).retryMode || Tq8.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? _q8.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? xoQ.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? (0, w1A.loadConfig)(mrA.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, Z),
                useFipsEndpoint: A?.useFipsEndpoint ?? (0, w1A.loadConfig)(mrA.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, Z),
                userAgentAppId: A?.userAgentAppId ?? (0, w1A.loadConfig)(PoQ.NODE_APP_ID_CONFIG_OPTIONS, Z)
            }
        };
    yoQ.getRuntimeConfig = vq8
});
