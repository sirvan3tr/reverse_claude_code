var Au1 = U((viQ) => {
    Object.defineProperty(viQ, "__esModule", {
        value: !0
    });
    viQ.resolveHttpAuthSchemeConfig = viQ.resolveStsAuthConfig = viQ.defaultSTSHttpAuthSchemeProvider = viQ.defaultSTSHttpAuthSchemeParametersProvider = void 0;
    var GE8 = CY(),
        eg1 = TE(),
        ZE8 = Qu1(),
        YE8 = async (A, Q, B) => {
            return {
                operation: (0, eg1.getSmithyContext)(Q).operation,
                region: await (0, eg1.normalizeProvider)(A.region)() || (() => {
                    throw Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    viQ.defaultSTSHttpAuthSchemeParametersProvider = YE8;

    function JE8(A) {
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

    function yiQ(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var XE8 = (A) => {
        let Q = [];
        switch (A.operation) {
            case "AssumeRoleWithSAML": {
                Q.push(yiQ(A));
                break
            }
            case "AssumeRoleWithWebIdentity": {
                Q.push(yiQ(A));
                break
            }
            default:
                Q.push(JE8(A))
        }
        return Q
    };
    viQ.defaultSTSHttpAuthSchemeProvider = XE8;
    var IE8 = (A) => Object.assign(A, {
        stsClientCtor: ZE8.STSClient
    });
    viQ.resolveStsAuthConfig = IE8;
    var WE8 = (A) => {
        let Q = viQ.resolveStsAuthConfig(A),
            B = (0, GE8.resolveAwsSdkSigV4Config)(Q);
        return Object.assign(B, {
            authSchemePreference: (0, eg1.normalizeProvider)(A.authSchemePreference ?? [])
        })
    };
    viQ.resolveHttpAuthSchemeConfig = WE8
});
