var JNQ = U((ZNQ) => {
    Object.defineProperty(ZNQ, "__esModule", {
        value: !0
    });
    ZNQ.getRuntimeConfig = void 0;
    var U36 = CY(),
        w36 = fh(),
        q36 = bG(),
        N36 = FC(),
        L36 = dO(),
        BNQ = XiA(),
        GNQ = kG(),
        O36 = jP1(),
        M36 = QNQ(),
        R36 = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? BNQ.fromBase64,
                base64Encoder: A?.base64Encoder ?? BNQ.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? M36.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? O36.defaultSSOOIDCHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (Q) => Q.getIdentityProvider("aws.auth#sigv4"),
                    signer: new U36.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (Q) => Q.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new q36.NoAuthSigner
                }],
                logger: A?.logger ?? new N36.NoOpLogger,
                protocol: A?.protocol ?? new w36.AwsRestJsonProtocol({
                    defaultNamespace: "com.amazonaws.ssooidc"
                }),
                serviceId: A?.serviceId ?? "SSO OIDC",
                urlParser: A?.urlParser ?? L36.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? GNQ.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? GNQ.toUtf8
            }
        };
    ZNQ.getRuntimeConfig = R36
});
