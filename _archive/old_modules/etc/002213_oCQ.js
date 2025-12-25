var oCQ = U((Xe4) => {
    Xe4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Xe4.HttpAuthLocation || (Xe4.HttpAuthLocation = {}));
    Xe4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(Xe4.HttpApiKeyAuthLocation || (Xe4.HttpApiKeyAuthLocation = {}));
    Xe4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(Xe4.EndpointURLScheme || (Xe4.EndpointURLScheme = {}));
    Xe4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(Xe4.AlgorithmId || (Xe4.AlgorithmId = {}));
    var Be4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => Xe4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => Xe4.AlgorithmId.MD5,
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
        Ge4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        Ze4 = (A) => {
            return Be4(A)
        },
        Ye4 = (A) => {
            return Ge4(A)
        };
    Xe4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(Xe4.FieldPosition || (Xe4.FieldPosition = {}));
    var Je4 = "__smithy_context";
    Xe4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(Xe4.IniSectionType || (Xe4.IniSectionType = {}));
    Xe4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(Xe4.RequestHandlerProtocol || (Xe4.RequestHandlerProtocol = {}));
    Xe4.SMITHY_CONTEXT_KEY = Je4;
    Xe4.getDefaultClientConfiguration = Ze4;
    Xe4.resolveDefaultRuntimeConfig = Ye4
});
