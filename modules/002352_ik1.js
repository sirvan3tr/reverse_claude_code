var ik1 = U((qyQ) => {
    Object.defineProperty(qyQ, "__esModule", {
        value: !0
    });
    qyQ.resolveHttpAuthSchemeConfig = qyQ.defaultBedrockRuntimeHttpAuthSchemeProvider = qyQ.defaultBedrockRuntimeHttpAuthSchemeParametersProvider = void 0;
    var er6 = CY(),
        ck1 = bG(),
        lk1 = TE(),
        As6 = async (A, Q, B) => {
            return {
                operation: (0, lk1.getSmithyContext)(Q).operation,
                region: await (0, lk1.normalizeProvider)(A.region)() || (() => {
                    throw Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    qyQ.defaultBedrockRuntimeHttpAuthSchemeParametersProvider = As6;

    function Qs6(A) {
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

    function Bs6(A) {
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
    var Gs6 = (A) => {
        let Q = [];
        switch (A.operation) {
            default:
                Q.push(Qs6(A)), Q.push(Bs6(A))
        }
        return Q
    };
    qyQ.defaultBedrockRuntimeHttpAuthSchemeProvider = Gs6;
    var Zs6 = (A) => {
        let Q = (0, ck1.memoizeIdentityProvider)(A.token, ck1.isIdentityExpired, ck1.doesIdentityRequireRefresh),
            B = (0, er6.resolveAwsSdkSigV4Config)(A);
        return Object.assign(B, {
            authSchemePreference: (0, lk1.normalizeProvider)(A.authSchemePreference ?? []),
            token: Q
        })
    };
    qyQ.resolveHttpAuthSchemeConfig = Zs6
});
