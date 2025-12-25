var bEQ = U((xi4) => {
    xi4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(xi4.HttpAuthLocation || (xi4.HttpAuthLocation = {}));
    xi4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(xi4.HttpApiKeyAuthLocation || (xi4.HttpApiKeyAuthLocation = {}));
    xi4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(xi4.EndpointURLScheme || (xi4.EndpointURLScheme = {}));
    xi4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(xi4.AlgorithmId || (xi4.AlgorithmId = {}));
    var _i4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => xi4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => xi4.AlgorithmId.MD5,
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
        ji4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        Ti4 = (A) => {
            return _i4(A)
        },
        Pi4 = (A) => {
            return ji4(A)
        };
    xi4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(xi4.FieldPosition || (xi4.FieldPosition = {}));
    var Si4 = "__smithy_context";
    xi4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(xi4.IniSectionType || (xi4.IniSectionType = {}));
    xi4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(xi4.RequestHandlerProtocol || (xi4.RequestHandlerProtocol = {}));
    xi4.SMITHY_CONTEXT_KEY = Si4;
    xi4.getDefaultClientConfiguration = Ti4;
    xi4.resolveDefaultRuntimeConfig = Pi4
});
