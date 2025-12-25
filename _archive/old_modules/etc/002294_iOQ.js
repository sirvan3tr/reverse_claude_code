var iOQ = U((cOQ) => {
    Object.defineProperty(cOQ, "__esModule", {
        value: !0
    });
    cOQ.defaultEndpointResolver = void 0;
    var LX6 = Jy(),
        bS1 = Nj(),
        OX6 = pOQ(),
        MX6 = new bS1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        RX6 = (A, Q = {}) => {
            return MX6.get(A, () => (0, bS1.resolveEndpoint)(OX6.ruleSet, {
                endpointParams: A,
                logger: Q.logger
            }))
        };
    cOQ.defaultEndpointResolver = RX6;
    bS1.customEndpointFunctions.aws = LX6.awsEndpointFunctions
});
