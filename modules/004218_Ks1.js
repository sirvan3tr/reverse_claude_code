var Ks1 = U((ELG, VTB) => {
    var $Q1 = kv().Buffer,
        oF3 = LA("stream"),
        rF3 = LA("util");

    function UQ1(A) {
        if (this.buffer = null, this.writable = !0, this.readable = !0, !A) return this.buffer = $Q1.alloc(0), this;
        if (typeof A.pipe === "function") return this.buffer = $Q1.alloc(0), A.pipe(this), this;
        if (A.length || typeof A === "object") return this.buffer = A, this.writable = !1, process.nextTick(function() {
            this.emit("end", A), this.readable = !1, this.emit("close")
        }.bind(this)), this;
        throw TypeError("Unexpected data type (" + typeof A + ")")
    }
    rF3.inherits(UQ1, oF3);
    UQ1.prototype.write = function(Q) {
        this.buffer = $Q1.concat([this.buffer, $Q1.from(Q)]), this.emit("data", Q)
    };
    UQ1.prototype.end = function(Q) {
        if (Q) this.write(Q);
        this.emit("end", Q), this.emit("close"), this.writable = !1, this.readable = !1
    };
    VTB.exports = UQ1
});
