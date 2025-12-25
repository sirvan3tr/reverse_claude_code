var joQ = U((RoQ) => {
    Object.defineProperty(RoQ, "__esModule", {
        value: !0
    });
    RoQ.getRuntimeConfig = void 0;
    var zq8 = CY(),
        Cq8 = fh(),
        $q8 = bG(),
        Uq8 = RqA(),
        wq8 = dO(),
        OoQ = GoQ(),
        MoQ = kG(),
        qq8 = cu1(),
        Nq8 = LoQ(),
        Lq8 = (A) => {
            return {
                apiVersion: "2014-06-30",
                base64Decoder: A?.base64Decoder ?? OoQ.fromBase64,
                base64Encoder: A?.base64Encoder ?? OoQ.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? Nq8.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? qq8.defaultCognitoIdentityHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Q) => Q.getIdentityProvider("aws.auth#sigv4"),
                    signer: new zq8.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (Q) => Q.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new $q8.NoAuthSigner
                }],
                logger: A?.logger ?? new Uq8.NoOpLogger,
                protocol: A?.protocol ?? new Cq8.AwsJson1_1Protocol({
                    defaultNamespace: "com.amazonaws.cognitoidentity",
                    serviceTarget: "AWSCognitoIdentityService",
                    awsQueryCompatible: !1
                }),
                serviceId: A?.serviceId ?? "Cognito Identity",
                urlParser: A?.urlParser ?? wq8.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? MoQ.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? MoQ.toUtf8
            }
        };
    RoQ.getRuntimeConfig = Lq8
});
