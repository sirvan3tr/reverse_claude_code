var GvQ = U((QvQ) => {
    Object.defineProperty(QvQ, "__esModule", {
        value: !0
    });
    QvQ.defaultEndpointResolver = void 0;
    var ds6 = Jy(),
        tk1 = Nj(),
        ps6 = AvQ(),
        cs6 = new tk1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        ls6 = (A, Q = {}) => {
            return cs6.get(A, () => (0, tk1.resolveEndpoint)(ps6.ruleSet, {
                endpointParams: A,
                logger: Q.logger
            }))
        };
    QvQ.defaultEndpointResolver = ls6;
    tk1.customEndpointFunctions.aws = ds6.awsEndpointFunctions
});
