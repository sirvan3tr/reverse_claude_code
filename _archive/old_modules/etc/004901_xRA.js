var xRA = U((dkB) => {
    Object.defineProperty(dkB, "__esModule", {
        value: !0
    });
    dkB.default = void 0;
    var Vq3 = Hq3(SRA());

    function Hq3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var $F = [];
    for (let A = 0; A < 256; ++A) $F.push((A + 256).toString(16).substr(1));

    function Dq3(A, Q = 0) {
        let B = ($F[A[Q + 0]] + $F[A[Q + 1]] + $F[A[Q + 2]] + $F[A[Q + 3]] + "-" + $F[A[Q + 4]] + $F[A[Q + 5]] + "-" + $F[A[Q + 6]] + $F[A[Q + 7]] + "-" + $F[A[Q + 8]] + $F[A[Q + 9]] + "-" + $F[A[Q + 10]] + $F[A[Q + 11]] + $F[A[Q + 12]] + $F[A[Q + 13]] + $F[A[Q + 14]] + $F[A[Q + 15]]).toLowerCase();
        if (!(0, Vq3.default)(B)) throw TypeError("Stringified UUID is invalid");
        return B
    }
    var Fq3 = Dq3;
    dkB.default = Fq3
});
