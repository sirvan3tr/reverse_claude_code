var oGB = U((nGB) => {
    Object.defineProperty(nGB, "__esModule", {
        value: !0
    });
    nGB.hostDetector = void 0;
    var Lp1 = ZNA(),
        lGB = LA("os"),
        Ja8 = dGB(),
        Xa8 = Np1();
    class iGB {
        detect(A) {
            return {
                attributes: {
                    [Lp1.ATTR_HOST_NAME]: (0, lGB.hostname)(),
                    [Lp1.ATTR_HOST_ARCH]: (0, Xa8.normalizeArch)((0, lGB.arch)()),
                    [Lp1.ATTR_HOST_ID]: (0, Ja8.getMachineId)()
                }
            }
        }
    }
    nGB.hostDetector = new iGB
});
