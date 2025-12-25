var jP1 = U((QqQ) => {
    Object.defineProperty(QqQ, "__esModule", {
        value: !0
    });
    QqQ.resolveHttpAuthSchemeConfig = QqQ.defaultSSOOIDCHttpAuthSchemeProvider = QqQ.defaultSSOOIDCHttpAuthSchemeParametersProvider = void 0;
    var h66 = CY(),
        _P1 = TE(),
        g66 = async (A, Q, B) => {
            return {
                operation: (0, _P1.getSmithyContext)(Q).operation,
                region: await (0, _P1.normalizeProvider)(A.region)() || (() => {
                    throw Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    QqQ.defaultSSOOIDCHttpAuthSchemeParametersProvider = g66;

    function u66(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "sso-oauth",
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

    function m66(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var d66 = (A) => {
        let Q = [];
        switch (A.operation) {
            case "CreateToken": {
                Q.push(m66(A));
                break
            }
            default:
                Q.push(u66(A))
        }
        return Q
    };
    QqQ.defaultSSOOIDCHttpAuthSchemeProvider = d66;
    var p66 = (A) => {
        let Q = (0, h66.resolveAwsSdkSigV4Config)(A);
        return Object.assign(Q, {
            authSchemePreference: (0, _P1.normalizeProvider)(A.authSchemePreference ?? [])
        })
    };
    QqQ.resolveHttpAuthSchemeConfig = p66
});
