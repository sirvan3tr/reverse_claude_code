var Hs1 = U((zLG, HTB) => {
    var nOA = LA("buffer").Buffer,
        Vs1 = LA("buffer").SlowBuffer;
    HTB.exports = wQ1;

    function wQ1(A, Q) {
        if (!nOA.isBuffer(A) || !nOA.isBuffer(Q)) return !1;
        if (A.length !== Q.length) return !1;
        var B = 0;
        for (var G = 0; G < A.length; G++) B |= A[G] ^ Q[G];
        return B === 0
    }
    wQ1.install = function() {
        nOA.prototype.equal = Vs1.prototype.equal = function(Q) {
            return wQ1(this, Q)
        }
    };
    var sF3 = nOA.prototype.equal,
        tF3 = Vs1.prototype.equal;
    wQ1.restore = function() {
        nOA.prototype.equal = sF3, Vs1.prototype.equal = tF3
    }
});
