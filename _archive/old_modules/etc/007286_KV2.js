var KV2 = U((PEZ, WV2) => {
    WV2.exports = Q9A;
    var IV2 = yG1();
    (Q9A.prototype = Object.create(IV2.prototype)).constructor = Q9A;
    var XV2 = dk();

    function Q9A(A) {
        IV2.call(this, A)
    }
    Q9A._configure = function() {
        if (XV2.Buffer) Q9A.prototype._slice = XV2.Buffer.prototype.slice
    };
    Q9A.prototype.string = function() {
        var Q = this.uint32();
        return this.buf.utf8Slice ? this.buf.utf8Slice(this.pos, this.pos = Math.min(this.pos + Q, this.len)) : this.buf.toString("utf-8", this.pos, this.pos = Math.min(this.pos + Q, this.len))
    };
    Q9A._configure()
});
