var fk1 = U((Zr6) => {
    Zr6.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Zr6.HttpAuthLocation || (Zr6.HttpAuthLocation = {}));
    Zr6.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Zr6.HttpApiKeyAuthLocation || (Zr6.HttpApiKeyAuthLocation = {}));
    Zr6.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(Zr6.EndpointURLScheme || (Zr6.EndpointURLScheme = {}));
    Zr6.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(Zr6.AlgorithmId || (Zr6.AlgorithmId = {}));
    var eo6 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => Zr6.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => Zr6.AlgorithmId.MD5,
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
        Ar6 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        Qr6 = (A) => {
            return eo6(A)
        },
        Br6 = (A) => {
            return Ar6(A)
        };
    Zr6.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(Zr6.FieldPosition || (Zr6.FieldPosition = {}));
    var Gr6 = "__smithy_context";
    Zr6.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(Zr6.IniSectionType || (Zr6.IniSectionType = {}));
    Zr6.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(Zr6.RequestHandlerProtocol || (Zr6.RequestHandlerProtocol = {}));
    Zr6.SMITHY_CONTEXT_KEY = Gr6;
    Zr6.getDefaultClientConfiguration = Qr6;
    Zr6.resolveDefaultRuntimeConfig = Br6
});
