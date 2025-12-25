var MOQ = U((sJ6) => {
    sJ6.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(sJ6.HttpAuthLocation || (sJ6.HttpAuthLocation = {}));
    sJ6.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(sJ6.HttpApiKeyAuthLocation || (sJ6.HttpApiKeyAuthLocation = {}));
    sJ6.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(sJ6.EndpointURLScheme || (sJ6.EndpointURLScheme = {}));
    sJ6.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(sJ6.AlgorithmId || (sJ6.AlgorithmId = {}));
    var iJ6 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => sJ6.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => sJ6.AlgorithmId.MD5,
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
        nJ6 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        aJ6 = (A) => {
            return iJ6(A)
        },
        oJ6 = (A) => {
            return nJ6(A)
        };
    sJ6.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(sJ6.FieldPosition || (sJ6.FieldPosition = {}));
    var rJ6 = "__smithy_context";
    sJ6.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(sJ6.IniSectionType || (sJ6.IniSectionType = {}));
    sJ6.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(sJ6.RequestHandlerProtocol || (sJ6.RequestHandlerProtocol = {}));
    sJ6.SMITHY_CONTEXT_KEY = rJ6;
    sJ6.getDefaultClientConfiguration = aJ6;
    sJ6.resolveDefaultRuntimeConfig = oJ6
});
