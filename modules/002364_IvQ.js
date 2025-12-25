var IvQ = U((JvQ) => {
    Object.defineProperty(JvQ, "__esModule", {
        value: !0
    });
    JvQ.getRuntimeConfig = void 0;
    var is6 = CY(),
        ns6 = fh(),
        as6 = bG(),
        os6 = sUA(),
        rs6 = dO(),
        ZvQ = hyQ(),
        YvQ = kG(),
        ss6 = ik1(),
        ts6 = GvQ(),
        es6 = (A) => {
            return {
                apiVersion: "2023-09-30",
                base64Decoder: A?.base64Decoder ?? ZvQ.fromBase64,
                base64Encoder: A?.base64Encoder ?? ZvQ.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? ts6.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? ss6.defaultBedrockRuntimeHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Q) => Q.getIdentityProvider("aws.auth#sigv4"),
                    signer: new is6.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#httpBearerAuth",
                    identityProvider: (Q) => Q.getIdentityProvider("smithy.api#httpBearerAuth"),
                    signer: new as6.HttpBearerAuthSigner
                }],
                logger: A?.logger ?? new os6.NoOpLogger,
                protocol: A?.protocol ?? new ns6.AwsRestJsonProtocol({
                    defaultNamespace: "com.amazonaws.bedrockruntime"
                }),
                serviceId: A?.serviceId ?? "Bedrock Runtime",
                urlParser: A?.urlParser ?? rs6.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? YvQ.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? YvQ.toUtf8
            }
        };
    JvQ.getRuntimeConfig = es6
});
