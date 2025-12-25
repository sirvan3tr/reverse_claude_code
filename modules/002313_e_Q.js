var e_Q = U((s_Q) => {
    Object.defineProperty(s_Q, "__esModule", {
        value: !0
    });
    s_Q.getRuntimeConfig = void 0;
    var jH6 = CY(),
        TH6 = fh(),
        PH6 = bG(),
        SH6 = GUA(),
        xH6 = dO(),
        o_Q = T_Q(),
        r_Q = kG(),
        yH6 = pT1(),
        vH6 = a_Q(),
        kH6 = (A) => {
            return {
                apiVersion: "2023-04-20",
                base64Decoder: A?.base64Decoder ?? o_Q.fromBase64,
                base64Encoder: A?.base64Encoder ?? o_Q.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? vH6.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? yH6.defaultBedrockHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Q) => Q.getIdentityProvider("aws.auth#sigv4"),
                    signer: new jH6.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#httpBearerAuth",
                    identityProvider: (Q) => Q.getIdentityProvider("smithy.api#httpBearerAuth"),
                    signer: new PH6.HttpBearerAuthSigner
                }],
                logger: A?.logger ?? new SH6.NoOpLogger,
                protocol: A?.protocol ?? new TH6.AwsRestJsonProtocol({
                    defaultNamespace: "com.amazonaws.bedrock"
                }),
                serviceId: A?.serviceId ?? "Bedrock",
                urlParser: A?.urlParser ?? xH6.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? r_Q.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? r_Q.toUtf8
            }
        };
    s_Q.getRuntimeConfig = kH6
});
