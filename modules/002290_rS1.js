var rS1 = U((PMQ) => {
    Object.defineProperty(PMQ, "__esModule", {
        value: !0
    });
    PMQ.resolveHttpAuthSchemeConfig = PMQ.resolveStsAuthConfig = PMQ.defaultSTSHttpAuthSchemeProvider = PMQ.defaultSTSHttpAuthSchemeParametersProvider = void 0;
    var lI6 = CY(),
        oS1 = TE(),
        iI6 = sS1(),
        nI6 = async (A, Q, B) => {
            return {
                operation: (0, oS1.getSmithyContext)(Q).operation,
                region: await (0, oS1.normalizeProvider)(A.region)() || (() => {
                    throw Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    PMQ.defaultSTSHttpAuthSchemeParametersProvider = nI6;

    function aI6(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "sts",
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

    function oI6(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var rI6 = (A) => {
        let Q = [];
        switch (A.operation) {
            case "AssumeRoleWithWebIdentity": {
                Q.push(oI6(A));
                break
            }
            default:
                Q.push(aI6(A))
        }
        return Q
    };
    PMQ.defaultSTSHttpAuthSchemeProvider = rI6;
    var sI6 = (A) => Object.assign(A, {
        stsClientCtor: iI6.STSClient
    });
    PMQ.resolveStsAuthConfig = sI6;
    var tI6 = (A) => {
        let Q = PMQ.resolveStsAuthConfig(A),
            B = (0, lI6.resolveAwsSdkSigV4Config)(Q);
        return Object.assign(B, {
            authSchemePreference: (0, oS1.normalizeProvider)(A.authSchemePreference ?? [])
        })
    };
    PMQ.resolveHttpAuthSchemeConfig = tI6
});
