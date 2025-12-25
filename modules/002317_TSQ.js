var TSQ = U((Ii6) => {
    Ii6.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Ii6.HttpAuthLocation || (Ii6.HttpAuthLocation = {}));
    Ii6.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Ii6.HttpApiKeyAuthLocation || (Ii6.HttpApiKeyAuthLocation = {}));
    Ii6.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(Ii6.EndpointURLScheme || (Ii6.EndpointURLScheme = {}));
    Ii6.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(Ii6.AlgorithmId || (Ii6.AlgorithmId = {}));
    var Gi6 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => Ii6.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => Ii6.AlgorithmId.MD5,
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
        Zi6 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        Yi6 = (A) => {
            return Gi6(A)
        },
        Ji6 = (A) => {
            return Zi6(A)
        };
    Ii6.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(Ii6.FieldPosition || (Ii6.FieldPosition = {}));
    var Xi6 = "__smithy_context";
    Ii6.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(Ii6.IniSectionType || (Ii6.IniSectionType = {}));
    Ii6.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(Ii6.RequestHandlerProtocol || (Ii6.RequestHandlerProtocol = {}));
    Ii6.SMITHY_CONTEXT_KEY = Xi6;
    Ii6.getDefaultClientConfiguration = Yi6;
    Ii6.resolveDefaultRuntimeConfig = Ji6
});
