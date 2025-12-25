var mnQ = U((gnQ) => {
    Object.defineProperty(gnQ, "__esModule", {
        value: !0
    });
    gnQ.resolveHttpAuthRuntimeConfig = gnQ.getHttpAuthExtensionConfiguration = void 0;
    var Dz8 = (A) => {
        let {
            httpAuthSchemes: Q,
            httpAuthSchemeProvider: B,
            credentials: G
        } = A;
        return {
            setHttpAuthScheme(Z) {
                let Y = Q.findIndex((J) => J.schemeId === Z.schemeId);
                if (Y === -1) Q.push(Z);
                else Q.splice(Y, 1, Z)
            },
            httpAuthSchemes() {
                return Q
            },
            setHttpAuthSchemeProvider(Z) {
                B = Z
            },
            httpAuthSchemeProvider() {
                return B
            },
            setCredentials(Z) {
                G = Z
            },
            credentials() {
                return G
            }
        }
    };
    gnQ.getHttpAuthExtensionConfiguration = Dz8;
    var Fz8 = (A) => {
        return {
            httpAuthSchemes: A.httpAuthSchemes(),
            httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
            credentials: A.credentials()
        }
    };
    gnQ.resolveHttpAuthRuntimeConfig = Fz8
});
