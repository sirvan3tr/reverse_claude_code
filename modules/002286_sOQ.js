var sOQ = U((oOQ) => {
    Object.defineProperty(oOQ, "__esModule", {
        value: !0
    });
    oOQ.getRuntimeConfig = void 0;
    var _X6 = CY(),
        jX6 = fh(),
        TX6 = bG(),
        PX6 = FC(),
        SX6 = dO(),
        nOQ = XiA(),
        aOQ = kG(),
        xX6 = SS1(),
        yX6 = iOQ(),
        vX6 = (A) => {
            return {
                apiVersion: "2023-01-01",
                base64Decoder: A?.base64Decoder ?? nOQ.fromBase64,
                base64Encoder: A?.base64Encoder ?? nOQ.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? yX6.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? xX6.defaultSigninHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Q) => Q.getIdentityProvider("aws.auth#sigv4"),
                    signer: new _X6.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (Q) => Q.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new TX6.NoAuthSigner
                }],
                logger: A?.logger ?? new PX6.NoOpLogger,
                protocol: A?.protocol ?? new jX6.AwsRestJsonProtocol({
                    defaultNamespace: "com.amazonaws.signin"
                }),
                serviceId: A?.serviceId ?? "Signin",
                urlParser: A?.urlParser ?? SX6.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? aOQ.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? aOQ.toUtf8
            }
        };
    oOQ.getRuntimeConfig = vX6
});
