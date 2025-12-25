var DG1 = U((SJ2) => {
    Object.defineProperty(SJ2, "__esModule", {
        value: !0
    });
    SJ2.nextGreaterSquare = SJ2.ldexp = void 0;

    function RW5(A, Q) {
        if (A === 0 || A === Number.POSITIVE_INFINITY || A === Number.NEGATIVE_INFINITY || Number.isNaN(A)) return A;
        return A * Math.pow(2, Q)
    }
    SJ2.ldexp = RW5;

    function _W5(A) {
        return A--, A |= A >> 1, A |= A >> 2, A |= A >> 4, A |= A >> 8, A |= A >> 16, A++, A
    }
    SJ2.nextGreaterSquare = _W5
});
