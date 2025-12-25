var LoQ = U((qoQ) => {
    Object.defineProperty(qoQ, "__esModule", {
        value: !0
    });
    qoQ.defaultEndpointResolver = void 0;
    var Hq8 = Jy(),
        ou1 = Nj(),
        Dq8 = woQ(),
        Fq8 = new ou1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        Eq8 = (A, Q = {}) => {
            return Fq8.get(A, () => (0, ou1.resolveEndpoint)(Dq8.ruleSet, {
                endpointParams: A,
                logger: Q.logger
            }))
        };
    qoQ.defaultEndpointResolver = Eq8;
    ou1.customEndpointFunctions.aws = Hq8.awsEndpointFunctions
});
