var fr1 = U((cRB) => {
    Object.defineProperty(cRB, "__esModule", {
        value: !0
    });
    cRB.default = void 0;
    var eV3 = AH3(fOA());

    function AH3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function QH3(A) {
        if (!(0, eV3.default)(A)) throw TypeError("Invalid UUID");
        let Q, B = new Uint8Array(16);
        return B[0] = (Q = parseInt(A.slice(0, 8), 16)) >>> 24, B[1] = Q >>> 16 & 255, B[2] = Q >>> 8 & 255, B[3] = Q & 255, B[4] = (Q = parseInt(A.slice(9, 13), 16)) >>> 8, B[5] = Q & 255, B[6] = (Q = parseInt(A.slice(14, 18), 16)) >>> 8, B[7] = Q & 255, B[8] = (Q = parseInt(A.slice(19, 23), 16)) >>> 8, B[9] = Q & 255, B[10] = (Q = parseInt(A.slice(24, 36), 16)) / 1099511627776 & 255, B[11] = Q / 4294967296 & 255, B[12] = Q >>> 24 & 255, B[13] = Q >>> 16 & 255, B[14] = Q >>> 8 & 255, B[15] = Q & 255, B
    }
    var BH3 = QH3;
    cRB.default = BH3
});
