var yr1 = U((SRB) => {
    Object.defineProperty(SRB, "__esModule", {
        value: !0
    });
    SRB.default = bV3;
    var vV3 = kV3(LA("crypto"));

    function kV3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var BQ1 = new Uint8Array(256),
        QQ1 = BQ1.length;

    function bV3() {
        if (QQ1 > BQ1.length - 16) vV3.default.randomFillSync(BQ1), QQ1 = 0;
        return BQ1.slice(QQ1, QQ1 += 16)
    }
});
