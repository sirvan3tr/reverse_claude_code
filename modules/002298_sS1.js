var sS1 = U((Yx1) => {
    Object.defineProperty(Yx1, "__esModule", {
        value: !0
    });
    Yx1.STSClient = Yx1.__Client = void 0;
    var TRQ = wh(),
        SW6 = qh(),
        xW6 = Nh(),
        PRQ = Wy(),
        yW6 = AW(),
        Zx1 = bG(),
        vW6 = vJ(),
        kW6 = xh(),
        bW6 = Lj(),
        SRQ = rD(),
        yRQ = FC();
    Object.defineProperty(Yx1, "__Client", {
        enumerable: !0,
        get: function() {
            return yRQ.Client
        }
    });
    var xRQ = rS1(),
        fW6 = tS1(),
        hW6 = $RQ(),
        gW6 = jRQ();
    class vRQ extends yRQ.Client {
        config;
        constructor(...[A]) {
            let Q = (0, hW6.getRuntimeConfig)(A || {});
            super(Q);
            this.initConfig = Q;
            let B = (0, fW6.resolveClientEndpointParameters)(Q),
                G = (0, PRQ.resolveUserAgentConfig)(B),
                Z = (0, SRQ.resolveRetryConfig)(G),
                Y = (0, yW6.resolveRegionConfig)(Z),
                J = (0, TRQ.resolveHostHeaderConfig)(Y),
                X = (0, bW6.resolveEndpointConfig)(J),
                I = (0, xRQ.resolveHttpAuthSchemeConfig)(X),
                W = (0, gW6.resolveRuntimeExtensions)(I, A?.extensions || []);
            this.config = W, this.middlewareStack.use((0, vW6.getSchemaSerdePlugin)(this.config)), this.middlewareStack.use((0, PRQ.getUserAgentPlugin)(this.config)), this.middlewareStack.use((0, SRQ.getRetryPlugin)(this.config)), this.middlewareStack.use((0, kW6.getContentLengthPlugin)(this.config)), this.middlewareStack.use((0, TRQ.getHostHeaderPlugin)(this.config)), this.middlewareStack.use((0, SW6.getLoggerPlugin)(this.config)), this.middlewareStack.use((0, xW6.getRecursionDetectionPlugin)(this.config)), this.middlewareStack.use((0, Zx1.getHttpAuthSchemeEndpointRuleSetPlugin)(this.config, {
                httpAuthSchemeParametersProvider: xRQ.defaultSTSHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (K) => new Zx1.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": K.credentials
                })
            })), this.middlewareStack.use((0, Zx1.getHttpSigningPlugin)(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    Yx1.STSClient = vRQ
});
