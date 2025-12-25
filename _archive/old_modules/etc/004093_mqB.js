var mqB = U((gqB) => {
    Object.defineProperty(gqB, "__esModule", {
        value: !0
    });
    gqB.uint32ArrayFrom = void 0;

    function LG3(A) {
        if (!Uint32Array.from) {
            var Q = new Uint32Array(A.length),
                B = 0;
            while (B < A.length) Q[B] = A[B], B += 1;
            return Q
        }
        return Uint32Array.from(A)
    }
    gqB.uint32ArrayFrom = LG3
});
