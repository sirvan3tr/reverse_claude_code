var cu1 = U((laQ) => {
    Object.defineProperty(laQ, "__esModule", {
        value: !0
    });
    laQ.resolveHttpAuthSchemeConfig = laQ.defaultCognitoIdentityHttpAuthSchemeProvider = laQ.defaultCognitoIdentityHttpAuthSchemeParametersProvider = void 0;
    var dw8 = CY(),
        pu1 = TE(),
        pw8 = async (A, Q, B) => {
            return {
                operation: (0, pu1.getSmithyContext)(Q).operation,
                region: await (0, pu1.normalizeProvider)(A.region)() || (() => {
                    throw Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    laQ.defaultCognitoIdentityHttpAuthSchemeParametersProvider = pw8;

    function cw8(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "cognito-identity",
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

    function urA(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var lw8 = (A) => {
        let Q = [];
        switch (A.operation) {
            case "GetCredentialsForIdentity": {
                Q.push(urA(A));
                break
            }
            case "GetId": {
                Q.push(urA(A));
                break
            }
            case "GetOpenIdToken": {
                Q.push(urA(A));
                break
            }
            case "UnlinkIdentity": {
                Q.push(urA(A));
                break
            }
            default:
                Q.push(cw8(A))
        }
        return Q
    };
    laQ.defaultCognitoIdentityHttpAuthSchemeProvider = lw8;
    var iw8 = (A) => {
        let Q = (0, dw8.resolveAwsSdkSigV4Config)(A);
        return Object.assign(Q, {
            authSchemePreference: (0, pu1.normalizeProvider)(A.authSchemePreference ?? [])
        })
    };
    laQ.resolveHttpAuthSchemeConfig = iw8
});
