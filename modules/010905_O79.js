var O79 = U((gsY, L79) => {
    function PbA(A) {
        if (!A || A < 1) throw Error("BitMatrix size must be defined and greater than 0");
        this.size = A, this.data = new Uint8Array(A * A), this.reservedBit = new Uint8Array(A * A)
    }
    PbA.prototype.set = function(A, Q, B, G) {
        let Z = A * this.size + Q;
        if (this.data[Z] = B, G) this.reservedBit[Z] = !0
    };
    PbA.prototype.get = function(A, Q) {
        return this.data[A * this.size + Q]
    };
    PbA.prototype.xor = function(A, Q, B) {
        this.data[A * this.size + Q] ^= B
    };
    PbA.prototype.isReserved = function(A, Q) {
        return this.reservedBit[A * this.size + Q]
    };
    L79.exports = PbA
});
