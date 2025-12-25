var NnQ = U((wnQ) => {
    Object.defineProperty(wnQ, "__esModule", {
        value: !0
    });
    wnQ.defaultEndpointResolver = void 0;
    var SE8 = Jy(),
        Iu1 = Nj(),
        xE8 = UnQ(),
        yE8 = new Iu1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
        }),
        vE8 = (A, Q = {}) => {
            return yE8.get(A, () => (0, Iu1.resolveEndpoint)(xE8.ruleSet, {
                endpointParams: A,
                logger: Q.logger
            }))
        };
    wnQ.defaultEndpointResolver = vE8;
    Iu1.customEndpointFunctions.aws = SE8.awsEndpointFunctions
});
