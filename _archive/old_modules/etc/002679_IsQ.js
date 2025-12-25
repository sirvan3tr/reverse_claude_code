var IsQ = U((JsQ) => {
    Object.defineProperty(JsQ, "__esModule", {
        value: !0
    });
    JsQ.fromTemporaryCredentials = void 0;
    var M_8 = AW(),
        R_8 = MU(),
        __8 = jm1(),
        j_8 = YsQ(),
        T_8 = (A) => {
            return (0, j_8.fromTemporaryCredentials)(A, __8.fromNodeProviderChain, async ({
                profile: Q = process.env.AWS_PROFILE
            }) => (0, R_8.loadConfig)({
                environmentVariableSelector: (B) => B.AWS_REGION,
                configFileSelector: (B) => {
                    return B.region
                },
                default: () => {
                    return
                }
            }, {
                ...M_8.NODE_REGION_CONFIG_FILE_OPTIONS,
                profile: Q
            })())
        };
    JsQ.fromTemporaryCredentials = T_8
});
