var EvQ = U((DvQ) => {
    Object.defineProperty(DvQ, "__esModule", {
        value: !0
    });
    DvQ.getRuntimeConfig = void 0;
    var At6 = XZ(),
        Qt6 = At6.__importDefault(LyQ()),
        ek1 = CY(),
        Bt6 = MAA(),
        Gt6 = RyQ(),
        WvQ = ViA(),
        KvQ = yh(),
        nnA = AW(),
        Zt6 = bG(),
        Yt6 = jyQ(),
        Jt6 = vh(),
        VvQ = rD(),
        kAA = MU(),
        HvQ = QN(),
        Xt6 = kh(),
        It6 = Vy(),
        Wt6 = IvQ(),
        Kt6 = sUA(),
        Vt6 = gh(),
        Ht6 = sUA(),
        Dt6 = (A) => {
            (0, Ht6.emitWarningIfUnsupportedVersion)(process.version);
            let Q = (0, Vt6.resolveDefaultsModeConfig)(A),
                B = () => Q().then(Kt6.loadConfigsForDefaultMode),
                G = (0, Wt6.getRuntimeConfig)(A);
            (0, ek1.emitWarningIfUnsupportedVersion)(process.version);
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
                authSchemePreference: A?.authSchemePreference ?? (0, kAA.loadConfig)(ek1.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, Z),
                bodyLengthChecker: A?.bodyLengthChecker ?? Xt6.calculateBodyLength,
                credentialDefaultProvider: A?.credentialDefaultProvider ?? Bt6.defaultProvider,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? (0, KvQ.createDefaultUserAgentProvider)({
                    serviceId: G.serviceId,
                    clientVersion: Qt6.default.version
                }),
                eventStreamPayloadHandlerProvider: A?.eventStreamPayloadHandlerProvider ?? Gt6.eventStreamPayloadHandlerProvider,
                eventStreamSerdeProvider: A?.eventStreamSerdeProvider ?? Yt6.eventStreamSerdeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Y) => Y.getIdentityProvider("aws.auth#sigv4"),
                    signer: new ek1.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#httpBearerAuth",
                    identityProvider: (Y) => Y.getIdentityProvider("smithy.api#httpBearerAuth") || (async (J) => {
                        try {
                            return await (0, WvQ.fromEnvSigningName)({
                                signingName: "bedrock"
                            })()
                        } catch (X) {
                            return await (0, WvQ.nodeProvider)(J)(J)
                        }
                    }),
                    signer: new Zt6.HttpBearerAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? (0, kAA.loadConfig)(VvQ.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? (0, kAA.loadConfig)(nnA.NODE_REGION_CONFIG_OPTIONS, {
                    ...nnA.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...Z
                }),
                requestHandler: HvQ.NodeHttp2Handler.create(A?.requestHandler ?? (async () => ({
                    ...await B(),
                    disableConcurrentStreams: !0
                }))),
                retryMode: A?.retryMode ?? (0, kAA.loadConfig)({
                    ...VvQ.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await B()).retryMode || It6.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? Jt6.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? HvQ.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? (0, kAA.loadConfig)(nnA.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, Z),
                useFipsEndpoint: A?.useFipsEndpoint ?? (0, kAA.loadConfig)(nnA.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, Z),
                userAgentAppId: A?.userAgentAppId ?? (0, kAA.loadConfig)(KvQ.NODE_APP_ID_CONFIG_OPTIONS, Z)
            }
        };
    DvQ.getRuntimeConfig = Dt6
});
