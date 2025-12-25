var jxQ = U((Ja6) => {
    Ja6.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Ja6.HttpAuthLocation || (Ja6.HttpAuthLocation = {}));
    Ja6.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Ja6.HttpApiKeyAuthLocation || (Ja6.HttpApiKeyAuthLocation = {}));
    Ja6.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(Ja6.EndpointURLScheme || (Ja6.EndpointURLScheme = {}));
    Ja6.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(Ja6.AlgorithmId || (Ja6.AlgorithmId = {}));
    var Qa6 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => Ja6.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => Ja6.AlgorithmId.MD5,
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
        Ba6 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        Ga6 = (A) => {
            return Qa6(A)
        },
        Za6 = (A) => {
            return Ba6(A)
        };
    Ja6.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(Ja6.FieldPosition || (Ja6.FieldPosition = {}));
    var Ya6 = "__smithy_context";
    Ja6.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(Ja6.IniSectionType || (Ja6.IniSectionType = {}));
    Ja6.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(Ja6.RequestHandlerProtocol || (Ja6.RequestHandlerProtocol = {}));
    Ja6.SMITHY_CONTEXT_KEY = Ya6;
    Ja6.getDefaultClientConfiguration = Ga6;
    Ja6.resolveDefaultRuntimeConfig = Za6
});
