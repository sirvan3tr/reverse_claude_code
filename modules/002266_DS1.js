var DS1 = U((XLQ) => {
    Object.defineProperty(XLQ, "__esModule", {
        value: !0
    });
    XLQ.resolveHttpAuthSchemeConfig = XLQ.defaultSSOHttpAuthSchemeProvider = XLQ.defaultSSOHttpAuthSchemeParametersProvider = void 0;
    var XZ6 = CY(),
        HS1 = TE(),
        IZ6 = async (A, Q, B) => {
            return {
                operation: (0, HS1.getSmithyContext)(Q).operation,
                region: await (0, HS1.normalizeProvider)(A.region)() || (() => {
                    throw Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    XLQ.defaultSSOHttpAuthSchemeParametersProvider = IZ6;

    function WZ6(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "awsssoportal",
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

    function HiA(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var KZ6 = (A) => {
        let Q = [];
        switch (A.operation) {
            case "GetRoleCredentials": {
                Q.push(HiA(A));
                break
            }
            case "ListAccountRoles": {
                Q.push(HiA(A));
                break
            }
            case "ListAccounts": {
                Q.push(HiA(A));
                break
            }
            case "Logout": {
                Q.push(HiA(A));
                break
            }
            default:
                Q.push(WZ6(A))
        }
        return Q
    };
    XLQ.defaultSSOHttpAuthSchemeProvider = KZ6;
    var VZ6 = (A) => {
        let Q = (0, XZ6.resolveAwsSdkSigV4Config)(A);
        return Object.assign(Q, {
            authSchemePreference: (0, HS1.normalizeProvider)(A.authSchemePreference ?? [])
        })
    };
    XLQ.resolveHttpAuthSchemeConfig = VZ6
});
