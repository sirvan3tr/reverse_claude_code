var e79 = U((AtY, t79) => {
    var E87 = Ls();

    function ZFA(A) {
        if (this.mode = E87.BYTE, typeof A === "string") this.data = new TextEncoder().encode(A);
        else this.data = new Uint8Array(A)
    }
    ZFA.getBitsLength = function(Q) {
        return Q * 8
    };
    ZFA.prototype.getLength = function() {
        return this.data.length
    };
    ZFA.prototype.getBitsLength = function() {
        return ZFA.getBitsLength(this.data.length)
    };
    ZFA.prototype.write = function(A) {
        for (let Q = 0, B = this.data.length; Q < B; Q++) A.put(this.data[Q], 8)
    };
    t79.exports = ZFA
});
