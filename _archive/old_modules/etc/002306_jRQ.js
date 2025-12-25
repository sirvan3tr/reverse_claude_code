var jRQ = U((RRQ) => {
    Object.defineProperty(RRQ, "__esModule", {
        value: !0
    });
    RRQ.resolveRuntimeExtensions = void 0;
    var NRQ = Oj(),
        LRQ = KiA(),
        ORQ = FC(),
        MRQ = qRQ(),
        PW6 = (A, Q) => {
            let B = Object.assign((0, NRQ.getAwsRegionExtensionConfiguration)(A), (0, ORQ.getDefaultExtensionConfiguration)(A), (0, LRQ.getHttpHandlerExtensionConfiguration)(A), (0, MRQ.getHttpAuthExtensionConfiguration)(A));
            return Q.forEach((G) => G.configure(B)), Object.assign(A, (0, NRQ.resolveAwsRegionExtensionConfiguration)(B), (0, ORQ.resolveDefaultRuntimeConfig)(B), (0, LRQ.resolveHttpHandlerRuntimeConfig)(B), (0, MRQ.resolveHttpAuthRuntimeConfig)(B))
        };
    RRQ.resolveRuntimeExtensions = PW6
});
