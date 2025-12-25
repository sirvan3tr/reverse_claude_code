var z10 = U((kfG, ybB) => {
    var C21 = kv().Buffer,
        VN3 = LA("stream"),
        HN3 = LA("util");

    function $21(A) {
        if (this.buffer = null, this.writable = !0, this.readable = !0, !A) return this.buffer = C21.alloc(0), this;
        if (typeof A.pipe === "function") return this.buffer = C21.alloc(0), A.pipe(this), this;
        if (A.length || typeof A === "object") return this.buffer = A, this.writable = !1, process.nextTick(function() {
            this.emit("end", A), this.readable = !1, this.emit("close")
        }.bind(this)), this;
        throw TypeError("Unexpected data type (" + typeof A + ")")
    }
    HN3.inherits($21, VN3);
    $21.prototype.write = function(Q) {
        this.buffer = C21.concat([this.buffer, C21.from(Q)]), this.emit("data", Q)
    };
    $21.prototype.end = function(Q) {
        if (Q) this.write(Q);
        this.emit("end", Q), this.emit("close"), this.writable = !1, this.readable = !1
    };
    ybB.exports = $21
});
