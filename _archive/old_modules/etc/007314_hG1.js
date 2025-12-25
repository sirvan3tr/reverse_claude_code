var hG1 = U((yH2) => {
    Object.defineProperty(yH2, "__esModule", {
        value: !0
    });
    yH2.getNodeHttpConfigurationDefaults = yH2.mergeOtlpNodeHttpConfigurationWithDefaults = yH2.httpAgentFactoryFromOptions = void 0;
    var SH2 = PH2();

    function xH2(A) {
        return async (Q) => {
            let B = Q === "http:",
                G = B ? import("http") : import("https"),
                {
                    Agent: Z
                } = await G;
            if (B) {
                let {
                    ca: Y,
                    cert: J,
                    key: X,
                    ...I
                } = A;
                return new Z(I)
            }
            return new Z(A)
        }
    }
    yH2.httpAgentFactoryFromOptions = xH2;

    function YF5(A, Q, B) {
        return {
            ...(0, SH2.mergeOtlpHttpConfigurationWithDefaults)(A, Q, B),
            agentFactory: A.agentFactory ?? Q.agentFactory ?? B.agentFactory,
            userAgent: A.userAgent
        }
    }
    yH2.mergeOtlpNodeHttpConfigurationWithDefaults = YF5;

    function JF5(A, Q) {
        return {
            ...(0, SH2.getHttpConfigurationDefaults)(A, Q),
            agentFactory: xH2({
                keepAlive: !0
            })
        }
    }
    yH2.getNodeHttpConfigurationDefaults = JF5
});
