var QNQ = U((eqQ) => {
    Object.defineProperty(eqQ, "__esModule", {
        value: !0
    });
    eqQ.defaultEndpointResolver = void 0;
    var E36 = Jy(),
        cP1 = Nj(),
        z36 = tqQ(),
        C36 = new cP1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        $36 = (A, Q = {}) => {
            return C36.get(A, () => (0, cP1.resolveEndpoint)(z36.ruleSet, {
                endpointParams: A,
                logger: Q.logger
            }))
        };
    eqQ.defaultEndpointResolver = $36;
    cP1.customEndpointFunctions.aws = E36.awsEndpointFunctions
});
