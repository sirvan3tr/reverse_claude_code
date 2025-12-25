var hOA = U((hRB) => {
    Object.defineProperty(hRB, "__esModule", {
        value: !0
    });
    hRB.default = void 0;
    hRB.unsafeStringify = fRB;
    var pV3 = cV3(fOA());

    function cV3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var FF = [];
    for (let A = 0; A < 256; ++A) FF.push((A + 256).toString(16).slice(1));

    function fRB(A, Q = 0) {
        return FF[A[Q + 0]] + FF[A[Q + 1]] + FF[A[Q + 2]] + FF[A[Q + 3]] + "-" + FF[A[Q + 4]] + FF[A[Q + 5]] + "-" + FF[A[Q + 6]] + FF[A[Q + 7]] + "-" + FF[A[Q + 8]] + FF[A[Q + 9]] + "-" + FF[A[Q + 10]] + FF[A[Q + 11]] + FF[A[Q + 12]] + FF[A[Q + 13]] + FF[A[Q + 14]] + FF[A[Q + 15]]
    }

    function lV3(A, Q = 0) {
        let B = fRB(A, Q);
        if (!(0, pV3.default)(B)) throw TypeError("Stringified UUID is invalid");
        return B
    }
    var iV3 = lV3;
    hRB.default = iV3
});
