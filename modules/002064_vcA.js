var vcA = U((vWQ) => {
    Object.defineProperty(vWQ, "__esModule", {
        value: !0
    });
    vWQ.SDKType = void 0;
    var yWQ = {},
        X7A;
    vWQ.SDKType = {
        _get: (A) => {
            var Q;
            return ((Q = yWQ[A]) !== null && Q !== void 0 ? Q : "js-mono") + (X7A !== null && X7A !== void 0 ? X7A : "")
        },
        _setClientType(A, Q) {
            yWQ[A] = Q
        },
        _setBindingType(A) {
            if (!X7A || X7A === "-react") X7A = "-" + A
        }
    }
});
