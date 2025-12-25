var qM1 = U((BKQ) => {
    Object.defineProperty(BKQ, "__esModule", {
        value: !0
    });
    BKQ.SDKFlags = void 0;
    var QKQ = {};
    BKQ.SDKFlags = {
        setFlags: (A, Q) => {
            QKQ[A] = Q
        },
        get: (A, Q) => {
            var B, G;
            return (G = (B = QKQ[A]) === null || B === void 0 ? void 0 : B[Q]) !== null && G !== void 0 ? G : !1
        }
    }
});
