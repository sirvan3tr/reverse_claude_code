var X10 = U((bkB) => {
    Object.defineProperty(bkB, "__esModule", {
        value: !0
    });
    bkB.default = Zq3;
    var Bq3 = Gq3(LA("crypto"));

    function Gq3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var D21 = new Uint8Array(256),
        H21 = D21.length;

    function Zq3() {
        if (H21 > D21.length - 16) Bq3.default.randomFillSync(D21), H21 = 0;
        return D21.slice(H21, H21 += 16)
    }
});
