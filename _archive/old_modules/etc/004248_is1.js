var is1 = U((GXA) => {
    var wz3 = GXA && GXA.__classPrivateFieldGet || function(A, Q, B, G) {
            if (B === "a" && !G) throw TypeError("Private accessor was defined without a getter");
            if (typeof Q === "function" ? A !== Q || !G : !Q.has(A)) throw TypeError("Cannot read private member from an object whose class did not declare it");
            return B === "m" ? G : B === "a" ? G.call(A) : G ? G.value : Q.get(A)
        },
        _Q1, bPB;
    Object.defineProperty(GXA, "__esModule", {
        value: !0
    });
    GXA.AwsClient = void 0;
    var qz3 = ps1(),
        Nz3 = Mn(),
        Lz3 = vPB(),
        kPB = Ln();
    class tOA extends Nz3.BaseExternalAccountClient {
        constructor(A, Q) {
            super(A, Q);
            let B = (0, kPB.originalOrCamelOptions)(A),
                G = B.get("credential_source"),
                Z = B.get("aws_security_credentials_supplier");
            if (!G && !Z) throw Error("A credential source or AWS security credentials supplier must be specified.");
            if (G && Z) throw Error("Only one of credential source or AWS security credentials supplier can be specified.");
            if (Z) this.awsSecurityCredentialsSupplier = Z, this.regionalCredVerificationUrl = wz3(_Q1, _Q1, "f", bPB), this.credentialSourceType = "programmatic";
            else {
                let Y = (0, kPB.originalOrCamelOptions)(G);
                this.environmentId = Y.get("environment_id");
                let J = Y.get("region_url"),
                    X = Y.get("url"),
                    I = Y.get("imdsv2_session_token_url");
                this.awsSecurityCredentialsSupplier = new Lz3.DefaultAwsSecurityCredentialsSupplier({
                    regionUrl: J,
                    securityCredentialsUrl: X,
                    imdsV2SessionTokenUrl: I
                }), this.regionalCredVerificationUrl = Y.get("regional_cred_verification_url"), this.credentialSourceType = "aws", this.validateEnvironmentId()
            }
            this.awsRequestSigner = null, this.region = ""
        }
        validateEnvironmentId() {
            var A;
            let Q = (A = this.environmentId) === null || A === void 0 ? void 0 : A.match(/^(aws)(\d+)$/);
            if (!Q || !this.regionalCredVerificationUrl) throw Error('No valid AWS "credential_source" provided');
            else if (parseInt(Q[2], 10) !== 1) throw Error(`aws version "${Q[2]}" is not supported in the current build.`)
        }
        async retrieveSubjectToken() {
            if (!this.awsRequestSigner) this.region = await this.awsSecurityCredentialsSupplier.getAwsRegion(this.supplierContext), this.awsRequestSigner = new qz3.AwsRequestSigner(async () => {
                return this.awsSecurityCredentialsSupplier.getAwsSecurityCredentials(this.supplierContext)
            }, this.region);
            let A = await this.awsRequestSigner.getRequestOptions({
                    ..._Q1.RETRY_CONFIG,
                    url: this.regionalCredVerificationUrl.replace("{region}", this.region),
                    method: "POST"
                }),
                Q = [],
                B = Object.assign({
                    "x-goog-cloud-target-resource": this.audience
                }, A.headers);
            for (let G in B) Q.push({
                key: G,
                value: B[G]
            });
            return encodeURIComponent(JSON.stringify({
                url: A.url,
                method: A.method,
                headers: Q
            }))
        }
    }
    GXA.AwsClient = tOA;
    _Q1 = tOA;
    bPB = {
        value: "https://sts.{region}.amazonaws.com?Action=GetCallerIdentity&Version=2011-06-15"
    };
    tOA.AWS_EC2_METADATA_IPV4_ADDRESS = "169.254.169.254";
    tOA.AWS_EC2_METADATA_IPV6_ADDRESS = "fd00:ec2::254"
});
