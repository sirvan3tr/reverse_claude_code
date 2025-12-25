var QZB = U((eGB) => {
    Object.defineProperty(eGB, "__esModule", {
        value: !0
    });
    eGB.osDetector = void 0;
    var rGB = ZNA(),
        sGB = LA("os"),
        Ia8 = Np1();
    class tGB {
        detect(A) {
            return {
                attributes: {
                    [rGB.ATTR_OS_TYPE]: (0, Ia8.normalizeType)((0, sGB.platform)()),
                    [rGB.ATTR_OS_VERSION]: (0, sGB.release)()
                }
            }
        }
    }
    eGB.osDetector = new tGB
});
