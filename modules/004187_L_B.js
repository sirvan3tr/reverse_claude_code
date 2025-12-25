var L_B = U((q_B) => {
    Object.defineProperty(q_B, "__esModule", {
        value: !0
    });
    q_B.default = void 0;
    var vH3 = kH3(fOA());

    function kH3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function bH3(A) {
        if (!(0, vH3.default)(A)) throw TypeError("Invalid UUID");
        return parseInt(A.slice(14, 15), 16)
    }
    var fH3 = bH3;
    q_B.default = fH3
});
