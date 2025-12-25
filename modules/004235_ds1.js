var ds1 = U((OPB) => {
    Object.defineProperty(OPB, "__esModule", {
        value: !0
    });
    OPB.IdentityPoolClient = void 0;
    var Fz3 = Mn(),
        us1 = Ln(),
        Ez3 = UPB(),
        zz3 = LPB();
    class ms1 extends Fz3.BaseExternalAccountClient {
        constructor(A, Q) {
            super(A, Q);
            let B = (0, us1.originalOrCamelOptions)(A),
                G = B.get("credential_source"),
                Z = B.get("subject_token_supplier");
            if (!G && !Z) throw Error("A credential source or subject token supplier must be specified.");
            if (G && Z) throw Error("Only one of credential source or subject token supplier can be specified.");
            if (Z) this.subjectTokenSupplier = Z, this.credentialSourceType = "programmatic";
            else {
                let Y = (0, us1.originalOrCamelOptions)(G),
                    J = (0, us1.originalOrCamelOptions)(Y.get("format")),
                    X = J.get("type") || "text",
                    I = J.get("subject_token_field_name");
                if (X !== "json" && X !== "text") throw Error(`Invalid credential_source format "${X}"`);
                if (X === "json" && !I) throw Error("Missing subject_token_field_name for JSON credential_source format");
                let W = Y.get("file"),
                    K = Y.get("url"),
                    V = Y.get("headers");
                if (W && K) throw Error('No valid Identity Pool "credential_source" provided, must be either file or url.');
                else if (W && !K) this.credentialSourceType = "file", this.subjectTokenSupplier = new Ez3.FileSubjectTokenSupplier({
                    filePath: W,
                    formatType: X,
                    subjectTokenFieldName: I
                });
                else if (!W && K) this.credentialSourceType = "url", this.subjectTokenSupplier = new zz3.UrlSubjectTokenSupplier({
                    url: K,
                    formatType: X,
                    subjectTokenFieldName: I,
                    headers: V,
                    additionalGaxiosOptions: ms1.RETRY_CONFIG
                });
                else throw Error('No valid Identity Pool "credential_source" provided, must be either file or url.')
            }
        }
        async retrieveSubjectToken() {
            return this.subjectTokenSupplier.getSubjectToken(this.supplierContext)
        }
    }
    OPB.IdentityPoolClient = ms1
});
