var WZB = U((XZB) => {
    Object.defineProperty(XZB, "__esModule", {
        value: !0
    });
    XZB.serviceInstanceIdDetector = void 0;
    var Va8 = ZNA(),
        Ha8 = LA("crypto");
    class JZB {
        detect(A) {
            return {
                attributes: {
                    [Va8.ATTR_SERVICE_INSTANCE_ID]: (0, Ha8.randomUUID)()
                }
            }
        }
    }
    XZB.serviceInstanceIdDetector = new JZB
});
