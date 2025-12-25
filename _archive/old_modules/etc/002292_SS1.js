var SS1 = U((POQ) => {
    Object.defineProperty(POQ, "__esModule", {
        value: !0
    });
    POQ.resolveHttpAuthSchemeConfig = POQ.defaultSigninHttpAuthSchemeProvider = POQ.defaultSigninHttpAuthSchemeParametersProvider = void 0;
    var FX6 = CY(),
        PS1 = TE(),
        EX6 = async (A, Q, B) => {
            return {
                operation: (0, PS1.getSmithyContext)(Q).operation,
                region: await (0, PS1.normalizeProvider)(A.region)() || (() => {
                    throw Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    POQ.defaultSigninHttpAuthSchemeParametersProvider = EX6;

    function zX6(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "signin",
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

    function CX6(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var $X6 = (A) => {
        let Q = [];
        switch (A.operation) {
            case "CreateOAuth2Token": {
                Q.push(CX6(A));
                break
            }
            default:
                Q.push(zX6(A))
        }
        return Q
    };
    POQ.defaultSigninHttpAuthSchemeProvider = $X6;
    var UX6 = (A) => {
        let Q = (0, FX6.resolveAwsSdkSigV4Config)(A);
        return Object.assign(Q, {
            authSchemePreference: (0, PS1.normalizeProvider)(A.authSchemePreference ?? [])
        })
    };
    POQ.resolveHttpAuthSchemeConfig = UX6
});
