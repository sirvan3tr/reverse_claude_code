var XRQ = U((YRQ) => {
    Object.defineProperty(YRQ, "__esModule", {
        value: !0
    });
    YRQ.defaultEndpointResolver = void 0;
    var ZW6 = Jy(),
        Bx1 = Nj(),
        YW6 = ZRQ(),
        JW6 = new Bx1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
        }),
        XW6 = (A, Q = {}) => {
            return JW6.get(A, () => (0, Bx1.resolveEndpoint)(YW6.ruleSet, {
                endpointParams: A,
                logger: Q.logger
            }))
        };
    YRQ.defaultEndpointResolver = XW6;
    Bx1.customEndpointFunctions.aws = ZW6.awsEndpointFunctions
});
