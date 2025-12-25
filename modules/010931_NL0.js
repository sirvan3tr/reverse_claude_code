var NL0 = U((VtY, wG9) => {
    var wL0 = [];
    (function() {
        for (let A = 0; A < 256; A++) {
            let Q = A;
            for (let B = 0; B < 8; B++)
                if (Q & 1) Q = 3988292384 ^ Q >>> 1;
                else Q = Q >>> 1;
            wL0[A] = Q
        }
    })();
    var qL0 = wG9.exports = function() {
        this._crc = -1
    };
    qL0.prototype.write = function(A) {
        for (let Q = 0; Q < A.length; Q++) this._crc = wL0[(this._crc ^ A[Q]) & 255] ^ this._crc >>> 8;
        return !0
    };
    qL0.prototype.crc32 = function() {
        return this._crc ^ -1
    };
    qL0.crc32 = function(A) {
        let Q = -1;
        for (let B = 0; B < A.length; B++) Q = wL0[(Q ^ A[B]) & 255] ^ Q >>> 8;
        return Q ^ -1
    }
});
