var DGB = U((VGB) => {
    Object.defineProperty(VGB, "__esModule", {
        value: !0
    });
    VGB.detectResources = void 0;
    var KGB = y9(),
        qp1 = wp1(),
        Bn8 = (A = {}) => {
            return (A.detectors || []).map((B) => {
                try {
                    let G = (0, qp1.resourceFromDetectedResource)(B.detect(A));
                    return KGB.diag.debug(`${B.constructor.name} found resource.`, G), G
                } catch (G) {
                    return KGB.diag.debug(`${B.constructor.name} failed: ${G.message}`), (0, qp1.emptyResource)()
                }
            }).reduce((B, G) => B.merge(G), (0, qp1.emptyResource)())
        };
    VGB.detectResources = Bn8
});
