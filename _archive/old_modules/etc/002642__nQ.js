var _nQ = U((MnQ) => {
    Object.defineProperty(MnQ, "__esModule", {
        value: !0
    });
    MnQ.getRuntimeConfig = void 0;
    var kE8 = CY(),
        bE8 = fh(),
        fE8 = bG(),
        hE8 = z1A(),
        gE8 = dO(),
        LnQ = oiQ(),
        OnQ = kG(),
        uE8 = Au1(),
        mE8 = NnQ(),
        dE8 = (A) => {
            return {
                apiVersion: "2011-06-15",
                base64Decoder: A?.base64Decoder ?? LnQ.fromBase64,
                base64Encoder: A?.base64Encoder ?? LnQ.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? mE8.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? uE8.defaultSTSHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Q) => Q.getIdentityProvider("aws.auth#sigv4"),
                    signer: new kE8.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (Q) => Q.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new fE8.NoAuthSigner
                }],
                logger: A?.logger ?? new hE8.NoOpLogger,
                protocol: A?.protocol ?? new bE8.AwsQueryProtocol({
                    defaultNamespace: "com.amazonaws.sts",
                    xmlNamespace: "https://sts.amazonaws.com/doc/2011-06-15/",
                    version: "2011-06-15"
                }),
                serviceId: A?.serviceId ?? "STS",
                urlParser: A?.urlParser ?? gE8.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? OnQ.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? OnQ.toUtf8
            }
        };
    MnQ.getRuntimeConfig = dE8
});
