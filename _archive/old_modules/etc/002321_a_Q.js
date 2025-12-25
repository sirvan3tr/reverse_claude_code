var a_Q = U((i_Q) => {
    Object.defineProperty(i_Q, "__esModule", {
        value: !0
    });
    i_Q.defaultEndpointResolver = void 0;
    var OH6 = Jy(),
        qx1 = Nj(),
        MH6 = l_Q(),
        RH6 = new qx1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        _H6 = (A, Q = {}) => {
            return RH6.get(A, () => (0, qx1.resolveEndpoint)(MH6.ruleSet, {
                endpointParams: A,
                logger: Q.logger
            }))
        };
    i_Q.defaultEndpointResolver = _H6;
    qx1.customEndpointFunctions.aws = OH6.awsEndpointFunctions
});
