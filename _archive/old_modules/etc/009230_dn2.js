var dn2 = U((gn2) => {
    Object.defineProperty(gn2, "__esModule", {
        value: !0
    });
    gn2.dispatch = gn2.getDelay = void 0;
    var hn2 = XZ(),
        We5 = BU0(),
        Ke5 = function(A, Q) {
            var B = Date.now() - A;
            return Math.max((Q !== null && Q !== void 0 ? Q : 300) - B, 0)
        };
    gn2.getDelay = Ke5;

    function Ve5(A, Q, B, G) {
        return hn2.__awaiter(this, void 0, void 0, function() {
            var Z, Y;
            return hn2.__generator(this, function(J) {
                switch (J.label) {
                    case 0:
                        if (B.emit("dispatch_start", A), Z = Date.now(), !Q.isEmpty()) return [3, 2];
                        return [4, Q.dispatchSingle(A)];
                    case 1:
                        return Y = J.sent(), [3, 4];
                    case 2:
                        return [4, Q.dispatch(A)];
                    case 3:
                        Y = J.sent(), J.label = 4;
                    case 4:
                        if (!(G === null || G === void 0 ? void 0 : G.callback)) return [3, 6];
                        return [4, (0, We5.invokeCallback)(Y, G.callback, gn2.getDelay(Z, G.timeout))];
                    case 5:
                        Y = J.sent(), J.label = 6;
                    case 6:
                        if (G === null || G === void 0 ? void 0 : G.debug) Y.flush();
                        return [2, Y]
                }
            })
        })
    }
    gn2.dispatch = Ve5
});
