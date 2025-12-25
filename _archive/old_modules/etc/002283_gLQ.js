var gLQ = U((fLQ) => {
    Object.defineProperty(fLQ, "__esModule", {
        value: !0
    });
    fLQ.defaultEndpointResolver = void 0;
    var SZ6 = Jy(),
        $S1 = Nj(),
        xZ6 = bLQ(),
        yZ6 = new $S1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        vZ6 = (A, Q = {}) => {
            return yZ6.get(A, () => (0, $S1.resolveEndpoint)(xZ6.ruleSet, {
                endpointParams: A,
                logger: Q.logger
            }))
        };
    fLQ.defaultEndpointResolver = vZ6;
    $S1.customEndpointFunctions.aws = SZ6.awsEndpointFunctions
});
