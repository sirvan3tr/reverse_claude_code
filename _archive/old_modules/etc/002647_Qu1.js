var Qu1 = U((Vu1) => {
    Object.defineProperty(Vu1, "__esModule", {
        value: !0
    });
    Vu1.STSClient = Vu1.__Client = void 0;
    var onQ = wh(),
        Cz8 = qh(),
        $z8 = Nh(),
        rnQ = Wy(),
        Uz8 = AW(),
        Ku1 = bG(),
        wz8 = vJ(),
        qz8 = xh(),
        Nz8 = Lj(),
        snQ = rD(),
        enQ = z1A();
    Object.defineProperty(Vu1, "__Client", {
        enumerable: !0,
        get: function() {
            return enQ.Client
        }
    });
    var tnQ = Au1(),
        Lz8 = Bu1(),
        Oz8 = vnQ(),
        Mz8 = anQ();
    class AaQ extends enQ.Client {
        config;
        constructor(...[A]) {
            let Q = (0, Oz8.getRuntimeConfig)(A || {});
            super(Q);
            this.initConfig = Q;
            let B = (0, Lz8.resolveClientEndpointParameters)(Q),
                G = (0, rnQ.resolveUserAgentConfig)(B),
                Z = (0, snQ.resolveRetryConfig)(G),
                Y = (0, Uz8.resolveRegionConfig)(Z),
                J = (0, onQ.resolveHostHeaderConfig)(Y),
                X = (0, Nz8.resolveEndpointConfig)(J),
                I = (0, tnQ.resolveHttpAuthSchemeConfig)(X),
                W = (0, Mz8.resolveRuntimeExtensions)(I, A?.extensions || []);
            this.config = W, this.middlewareStack.use((0, wz8.getSchemaSerdePlugin)(this.config)), this.middlewareStack.use((0, rnQ.getUserAgentPlugin)(this.config)), this.middlewareStack.use((0, snQ.getRetryPlugin)(this.config)), this.middlewareStack.use((0, qz8.getContentLengthPlugin)(this.config)), this.middlewareStack.use((0, onQ.getHostHeaderPlugin)(this.config)), this.middlewareStack.use((0, Cz8.getLoggerPlugin)(this.config)), this.middlewareStack.use((0, $z8.getRecursionDetectionPlugin)(this.config)), this.middlewareStack.use((0, Ku1.getHttpAuthSchemeEndpointRuleSetPlugin)(this.config, {
                httpAuthSchemeParametersProvider: tnQ.defaultSTSHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (K) => new Ku1.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": K.credentials
                })
            })), this.middlewareStack.use((0, Ku1.getHttpSigningPlugin)(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    Vu1.STSClient = AaQ
});
