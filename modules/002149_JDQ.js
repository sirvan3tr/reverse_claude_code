var JDQ = U((hu4) => {
    hu4.HttpAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(hu4.HttpAuthLocation || (hu4.HttpAuthLocation = {}));
    hu4.HttpApiKeyAuthLocation = void 0;
    (function(A) {
        A.HEADER = "header", A.QUERY = "query"
    })(hu4.HttpApiKeyAuthLocation || (hu4.HttpApiKeyAuthLocation = {}));
    hu4.EndpointURLScheme = void 0;
    (function(A) {
        A.HTTP = "http", A.HTTPS = "https"
    })(hu4.EndpointURLScheme || (hu4.EndpointURLScheme = {}));
    hu4.AlgorithmId = void 0;
    (function(A) {
        A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256"
    })(hu4.AlgorithmId || (hu4.AlgorithmId = {}));
    var yu4 = (A) => {
            let Q = [];
            if (A.sha256 !== void 0) Q.push({
                algorithmId: () => hu4.AlgorithmId.SHA256,
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) Q.push({
                algorithmId: () => hu4.AlgorithmId.MD5,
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
        vu4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        ku4 = (A) => {
            return yu4(A)
        },
        bu4 = (A) => {
            return vu4(A)
        };
    hu4.FieldPosition = void 0;
    (function(A) {
        A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER"
    })(hu4.FieldPosition || (hu4.FieldPosition = {}));
    var fu4 = "__smithy_context";
    hu4.IniSectionType = void 0;
    (function(A) {
        A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services"
    })(hu4.IniSectionType || (hu4.IniSectionType = {}));
    hu4.RequestHandlerProtocol = void 0;
    (function(A) {
        A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0"
    })(hu4.RequestHandlerProtocol || (hu4.RequestHandlerProtocol = {}));
    hu4.SMITHY_CONTEXT_KEY = fu4;
    hu4.getDefaultClientConfiguration = ku4;
    hu4.resolveDefaultRuntimeConfig = bu4
});
