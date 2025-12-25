var anQ = U((inQ) => {
    Object.defineProperty(inQ, "__esModule", {
        value: !0
    });
    inQ.resolveRuntimeExtensions = void 0;
    var dnQ = Oj(),
        pnQ = hnQ(),
        cnQ = z1A(),
        lnQ = mnQ(),
        zz8 = (A, Q) => {
            let B = Object.assign((0, dnQ.getAwsRegionExtensionConfiguration)(A), (0, cnQ.getDefaultExtensionConfiguration)(A), (0, pnQ.getHttpHandlerExtensionConfiguration)(A), (0, lnQ.getHttpAuthExtensionConfiguration)(A));
            return Q.forEach((G) => G.configure(B)), Object.assign(A, (0, dnQ.resolveAwsRegionExtensionConfiguration)(B), (0, cnQ.resolveDefaultRuntimeConfig)(B), (0, pnQ.resolveHttpHandlerRuntimeConfig)(B), (0, lnQ.resolveHttpAuthRuntimeConfig)(B))
        };
    inQ.resolveRuntimeExtensions = zz8
});
