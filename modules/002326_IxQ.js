var IxQ = U((JxQ) => {
    Object.defineProperty(JxQ, "__esModule", {
        value: !0
    });
    JxQ.uint32ArrayFrom = void 0;

    function Kn6(A) {
        if (!Uint32Array.from) {
            var Q = new Uint32Array(A.length),
                B = 0;
            while (B < A.length) Q[B] = A[B], B += 1;
            return Q
        }
        return Uint32Array.from(A)
    }
    JxQ.uint32ArrayFrom = Kn6
});
