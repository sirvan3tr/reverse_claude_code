var HRQ = U((KRQ) => {
    Object.defineProperty(KRQ, "__esModule", {
        value: !0
    });
    KRQ.getRuntimeConfig = void 0;
    var IW6 = CY(),
        WW6 = fh(),
        KW6 = bG(),
        VW6 = FC(),
        HW6 = dO(),
        IRQ = XiA(),
        WRQ = kG(),
        DW6 = rS1(),
        FW6 = XRQ(),
        EW6 = (A) => {
            return {
                apiVersion: "2011-06-15",
                base64Decoder: A?.base64Decoder ?? IRQ.fromBase64,
                base64Encoder: A?.base64Encoder ?? IRQ.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? FW6.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? DW6.defaultSTSHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Q) => Q.getIdentityProvider("aws.auth#sigv4"),
                    signer: new IW6.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (Q) => Q.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new KW6.NoAuthSigner
                }],
                logger: A?.logger ?? new VW6.NoOpLogger,
                protocol: A?.protocol ?? new WW6.AwsQueryProtocol({
                    defaultNamespace: "com.amazonaws.sts",
                    xmlNamespace: "https://sts.amazonaws.com/doc/2011-06-15/",
                    version: "2011-06-15"
                }),
                serviceId: A?.serviceId ?? "STS",
                urlParser: A?.urlParser ?? HW6.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? WRQ.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? WRQ.toUtf8
            }
        };
    KRQ.getRuntimeConfig = EW6
});
