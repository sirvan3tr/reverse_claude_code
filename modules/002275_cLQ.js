var cLQ = U((dLQ) => {
    Object.defineProperty(dLQ, "__esModule", {
        value: !0
    });
    dLQ.getRuntimeConfig = void 0;
    var kZ6 = CY(),
        bZ6 = fh(),
        fZ6 = bG(),
        hZ6 = EUA(),
        gZ6 = dO(),
        uLQ = ULQ(),
        mLQ = kG(),
        uZ6 = DS1(),
        mZ6 = gLQ(),
        dZ6 = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? uLQ.fromBase64,
                base64Encoder: A?.base64Encoder ?? uLQ.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? mZ6.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? uZ6.defaultSSOHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Q) => Q.getIdentityProvider("aws.auth#sigv4"),
                    signer: new kZ6.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (Q) => Q.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new fZ6.NoAuthSigner
                }],
                logger: A?.logger ?? new hZ6.NoOpLogger,
                protocol: A?.protocol ?? new bZ6.AwsRestJsonProtocol({
                    defaultNamespace: "com.amazonaws.sso"
                }),
                serviceId: A?.serviceId ?? "SSO",
                urlParser: A?.urlParser ?? gZ6.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? mLQ.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? mLQ.toUtf8
            }
        };
    dLQ.getRuntimeConfig = dZ6
});
