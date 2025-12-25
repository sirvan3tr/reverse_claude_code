var _L1 = U((n3Q) => {
    Object.defineProperty(n3Q, "__esModule", {
        value: !0
    });
    var p3Q = CQ(),
        c3Q = Xh(),
        GF4 = "cause",
        ZF4 = 5,
        l3Q = "LinkedErrors",
        YF4 = (A = {}) => {
            let Q = A.limit || ZF4,
                B = A.key || GF4;
            return {
                name: l3Q,
                setupOnce() {},
                preprocessEvent(G, Z, Y) {
                    let J = Y.getOptions();
                    p3Q.applyAggregateErrorsToEvent(p3Q.exceptionFromError, J.stackParser, J.maxValueLength, B, Q, G, Z)
                }
            }
        },
        i3Q = c3Q.defineIntegration(YF4),
        JF4 = c3Q.convertIntegrationFnToClass(l3Q, i3Q);
    n3Q.LinkedErrors = JF4;
    n3Q.linkedErrorsIntegration = i3Q
});
