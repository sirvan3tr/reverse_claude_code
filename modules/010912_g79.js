var g79 = U((isY, h79) => {
    var f79 = b79();

    function rN0(A) {
        if (this.genPoly = void 0, this.degree = A, this.degree) this.initialize(this.degree)
    }
    rN0.prototype.initialize = function(Q) {
        this.degree = Q, this.genPoly = f79.generateECPolynomial(this.degree)
    };
    rN0.prototype.encode = function(Q) {
        if (!this.genPoly) throw Error("Encoder not initialized");
        let B = new Uint8Array(Q.length + this.degree);
        B.set(Q);
        let G = f79.mod(B, this.genPoly),
            Z = this.degree - G.length;
        if (Z > 0) {
            let Y = new Uint8Array(this.degree);
            return Y.set(G, Z), Y
        }
        return G
    };
    h79.exports = rN0
});
