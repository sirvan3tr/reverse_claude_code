var mHQ = U((ig4) => {
    ig4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(ig4.HttpAuthLocation || (ig4.HttpAuthLocation = {}));
    ig4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(ig4.HttpApiKeyAuthLocation || (ig4.HttpApiKeyAuthLocation = {}));
    ig4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(ig4.EndpointURLScheme || (ig4.EndpointURLScheme = {}));
    ig4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(ig4.AlgorithmId || (ig4.AlgorithmId = {}));
    var mg4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => ig4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => ig4.AlgorithmId.MD5,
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
        dg4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        pg4 = (A) => {
            return mg4(A)
        },
        cg4 = (A) => {
            return dg4(A)
        };
    ig4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(ig4.FieldPosition || (ig4.FieldPosition = {}));
    var lg4 = "__smithy_context";
    ig4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(ig4.IniSectionType || (ig4.IniSectionType = {}));
    ig4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(ig4.RequestHandlerProtocol || (ig4.RequestHandlerProtocol = {}));
    ig4.SMITHY_CONTEXT_KEY = lg4;
    ig4.getDefaultClientConfiguration = pg4;
    ig4.resolveDefaultRuntimeConfig = cg4
});
