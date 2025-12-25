var o79 = U((tsY, a79) => {
    var D87 = Ls();

    function BFA(A) {
        this.mode = D87.NUMERIC, this.data = A.toString()
    }
    BFA.getBitsLength = function(Q) {
        return 10 * Math.floor(Q / 3) + (Q % 3 ? Q % 3 * 3 + 1 : 0)
    };
    BFA.prototype.getLength = function() {
        return this.data.length
    };
    BFA.prototype.getBitsLength = function() {
        return BFA.getBitsLength(this.data.length)
    };
    BFA.prototype.write = function(Q) {
        let B, G, Z;
        for (B = 0; B + 3 <= this.data.length; B += 3) G = this.data.substr(B, 3), Z = parseInt(G, 10), Q.put(Z, 10);
        let Y = this.data.length - B;
        if (Y > 0) G = this.data.substr(B), Z = parseInt(G, 10), Q.put(Z, Y * 3 + 1)
    };
    a79.exports = BFA
});
