var l$B = U((p$B) => {
    Object.defineProperty(p$B, "__esModule", {
        value: !0
    });
    p$B.uint32ArrayFrom = void 0;

    function u83(A) {
        if (!Uint32Array.from) {
            var Q = new Uint32Array(A.length),
                B = 0;
            while (B < A.length) Q[B] = A[B], B += 1;
            return Q
        }
        return Uint32Array.from(A)
    }
    p$B.uint32ArrayFrom = u83
});
