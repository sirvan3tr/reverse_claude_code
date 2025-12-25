var bG9 = U((UtY, kG9) => {
    var T37 = LA("util"),
        yG9 = LA("stream"),
        P37 = XFA(),
        S37 = _L0(),
        vG9 = kG9.exports = function(A) {
            yG9.call(this);
            let Q = A || {};
            this._packer = new S37(Q), this._deflate = this._packer.createDeflate(), this.readable = !0
        };
    T37.inherits(vG9, yG9);
    vG9.prototype.pack = function(A, Q, B, G) {
        if (this.emit("data", Buffer.from(P37.PNG_SIGNATURE)), this.emit("data", this._packer.packIHDR(Q, B)), G) this.emit("data", this._packer.packGAMA(G));
        let Z = this._packer.filterData(A, Q, B);
        this._deflate.on("error", this.emit.bind(this, "error")), this._deflate.on("data", function(Y) {
            this.emit("data", this._packer.packIDAT(Y))
        }.bind(this)), this._deflate.on("end", function() {
            this.emit("data", this._packer.packIEND()), this.emit("end")
        }.bind(this)), this._deflate.end(Z)
    }
});
