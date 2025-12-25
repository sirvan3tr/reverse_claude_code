var ZMQ = U((BMQ) => {
    Object.defineProperty(BMQ, "__esModule", {
        value: !0
    });
    BMQ.getRuntimeConfig = void 0;
    var kX6 = XZ(),
        bX6 = kX6.__importDefault(GiA()),
        tOQ = CY(),
        eOQ = yh(),
        kiA = AW(),
        fX6 = vh(),
        AMQ = rD(),
        $AA = MU(),
        QMQ = QN(),
        hX6 = kh(),
        gX6 = Vy(),
        uX6 = sOQ(),
        mX6 = FC(),
        dX6 = gh(),
        pX6 = FC(),
        cX6 = (A) => {
            (0, pX6.emitWarningIfUnsupportedVersion)(process.version);
            let Q = (0, dX6.resolveDefaultsModeConfig)(A),
                B = () => Q().then(mX6.loadConfigsForDefaultMode),
                G = (0, uX6.getRuntimeConfig)(A);
            (0, tOQ.emitWarningIfUnsupportedVersion)(process.version);
            let Z = {
                profile: A?.profile,
                logger: G.logger
            };
            return {
                ...G,
                ...A,
                runtime: "node",
                defaultsMode: Q,
                authSchemePreference: A?.authSchemePreference ?? (0, $AA.loadConfig)(tOQ.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, Z),
                bodyLengthChecker: A?.bodyLengthChecker ?? hX6.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? (0, eOQ.createDefaultUserAgentProvider)({
                    serviceId: G.serviceId,
                    clientVersion: bX6.default.version
                }),
                maxAttempts: A?.maxAttempts ?? (0, $AA.loadConfig)(AMQ.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? (0, $AA.loadConfig)(kiA.NODE_REGION_CONFIG_OPTIONS, {
                    ...kiA.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...Z
                }),
                requestHandler: QMQ.NodeHttpHandler.create(A?.requestHandler ?? B),
                retryMode: A?.retryMode ?? (0, $AA.loadConfig)({
                    ...AMQ.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await B()).retryMode || gX6.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? fX6.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? QMQ.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? (0, $AA.loadConfig)(kiA.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, Z),
                useFipsEndpoint: A?.useFipsEndpoint ?? (0, $AA.loadConfig)(kiA.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, Z),
                userAgentAppId: A?.userAgentAppId ?? (0, $AA.loadConfig)(eOQ.NODE_APP_ID_CONFIG_OPTIONS, Z)
            }
        };
    BMQ.getRuntimeConfig = cX6
});
