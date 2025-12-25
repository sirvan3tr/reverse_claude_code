var $T1 = U((u16) => {
    u16.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(u16.HttpAuthLocation || (u16.HttpAuthLocation = {}));
    u16.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(u16.HttpApiKeyAuthLocation || (u16.HttpApiKeyAuthLocation = {}));
    u16.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(u16.EndpointURLScheme || (u16.EndpointURLScheme = {}));
    u16.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(u16.AlgorithmId || (u16.AlgorithmId = {}));
    var k16 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => u16.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => u16.AlgorithmId.MD5,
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
        b16 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        f16 = (A) => {
            return k16(A)
        },
        h16 = (A) => {
            return b16(A)
        };
    u16.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(u16.FieldPosition || (u16.FieldPosition = {}));
    var g16 = "__smithy_context";
    u16.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(u16.IniSectionType || (u16.IniSectionType = {}));
    u16.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(u16.RequestHandlerProtocol || (u16.RequestHandlerProtocol = {}));
    u16.SMITHY_CONTEXT_KEY = g16;
    u16.getDefaultClientConfiguration = f16;
    u16.resolveDefaultRuntimeConfig = h16
});
