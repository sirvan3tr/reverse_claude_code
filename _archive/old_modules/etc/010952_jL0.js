var jL0 = U((wtY, cG9) => {
    var pG9 = cG9.exports = function(A) {
        this._buffer = A, this._reads = []
    };
    pG9.prototype.read = function(A, Q) {
        this._reads.push({
            length: Math.abs(A),
            allowLess: A < 0,
            func: Q
        })
    };
    pG9.prototype.process = function() {
        while (this._reads.length > 0 && this._buffer.length) {
            let A = this._reads[0];
            if (this._buffer.length && (this._buffer.length >= A.length || A.allowLess)) {
                this._reads.shift();
                let Q = this._buffer;
                this._buffer = Q.slice(A.length), A.func.call(this, Q.slice(0, A.length))
            } else break
        }
        if (this._reads.length > 0) return Error("There are some read requests waitng on finished stream");
        if (this._buffer.length > 0) return Error("unrecognised content at end of stream")
    }
});
