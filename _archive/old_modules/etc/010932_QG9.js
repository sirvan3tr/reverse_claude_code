var QG9 = U((QtY, AG9) => {
    var z87 = Ls(),
        C87 = qs();

    function YFA(A) {
        this.mode = z87.KANJI, this.data = A
    }
    YFA.getBitsLength = function(Q) {
        return Q * 13
    };
    YFA.prototype.getLength = function() {
        return this.data.length
    };
    YFA.prototype.getBitsLength = function() {
        return YFA.getBitsLength(this.data.length)
    };
    YFA.prototype.write = function(A) {
        let Q;
        for (Q = 0; Q < this.data.length; Q++) {
            let B = C87.toSJIS(this.data[Q]);
            if (B >= 33088 && B <= 40956) B -= 33088;
            else if (B >= 57408 && B <= 60351) B -= 49472;
            else throw Error("Invalid SJIS character: " + this.data[Q] + `
Make sure your charset is UTF-8`);
            B = (B >>> 8 & 255) * 192 + (B & 255), A.put(B, 13)
        }
    };
    AG9.exports = YFA
});
