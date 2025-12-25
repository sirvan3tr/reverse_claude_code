var yVQ = U((vf4) => {
    vf4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(vf4.HttpAuthLocation || (vf4.HttpAuthLocation = {}));
    vf4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(vf4.HttpApiKeyAuthLocation || (vf4.HttpApiKeyAuthLocation = {}));
    vf4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(vf4.EndpointURLScheme || (vf4.EndpointURLScheme = {}));
    vf4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(vf4.AlgorithmId || (vf4.AlgorithmId = {}));
    var Tf4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => vf4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => vf4.AlgorithmId.MD5,
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(B) {
                    Q.push(B)
                },
                checksumAlgorithms() {
                    return Q
                }
            }
        },
        Pf4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        Sf4 = (A) => {
            return Tf4(A)
        },
        xf4 = (A) => {
            return Pf4(A)
        };
    vf4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(vf4.FieldPosition || (vf4.FieldPosition = {}));
    var yf4 = "__smithy_context";
    vf4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(vf4.IniSectionType || (vf4.IniSectionType = {}));
    vf4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(vf4.RequestHandlerProtocol || (vf4.RequestHandlerProtocol = {}));
    vf4.SMITHY_CONTEXT_KEY = yf4;
    vf4.getDefaultClientConfiguration = Sf4;
    vf4.resolveDefaultRuntimeConfig = xf4
});
