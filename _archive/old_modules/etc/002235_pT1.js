var pT1 = U((hUQ) => {
    Object.defineProperty(hUQ, "__esModule", {
        value: !0
    });
    hUQ.resolveHttpAuthSchemeConfig = hUQ.defaultBedrockHttpAuthSchemeProvider = hUQ.defaultBedrockHttpAuthSchemeParametersProvider = void 0;
    var _B6 = CY(),
        mT1 = bG(),
        dT1 = TE(),
        jB6 = async (A, Q, B) => {
            return {
                operation: (0, dT1.getSmithyContext)(Q).operation,
                region: await (0, dT1.normalizeProvider)(A.region)() || (() => {
                    throw Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    hUQ.defaultBedrockHttpAuthSchemeParametersProvider = jB6;

    function TB6(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "bedrock",
                region: A.region
            },
            propertiesExtractor: (Q, B) => ({
                signingProperties: {
                    config: Q,
                    context: B
                }
            })
        }
    }

    function PB6(A) {
        return {
            schemeId: "smithy.api#httpBearerAuth",
            propertiesExtractor: ({
                profile: Q,
                filepath: B,
                configFilepath: G,
                ignoreCache: Z
            }, Y) => ({
                identityProperties: {
                    profile: Q,
                    filepath: B,
                    configFilepath: G,
                    ignoreCache: Z
                }
            })
        }
    }
    var SB6 = (A) => {
        let Q = [];
        switch (A.operation) {
            default:
                Q.push(TB6(A)), Q.push(PB6(A))
        }
        return Q
    };
    hUQ.defaultBedrockHttpAuthSchemeProvider = SB6;
    var xB6 = (A) => {
        let Q = (0, mT1.memoizeIdentityProvider)(A.token, mT1.isIdentityExpired, mT1.doesIdentityRequireRefresh),
            B = (0, _B6.resolveAwsSdkSigV4Config)(A);
        return Object.assign(B, {
            authSchemePreference: (0, dT1.normalizeProvider)(A.authSchemePreference ?? []),
            token: Q
        })
    };
    hUQ.resolveHttpAuthSchemeConfig = xB6
});
