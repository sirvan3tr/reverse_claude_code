var zL0 = U((YtY, HG9) => {
    var d87 = LA("util"),
        VG9 = LA("stream"),
        PS = HG9.exports = function() {
            VG9.call(this), this._buffers = [], this._buffered = 0, this._reads = [], this._paused = !1, this._encoding = "utf8", this.writable = !0
        };
    d87.inherits(PS, VG9);
    PS.prototype.read = function(A, Q) {
        this._reads.push({
            length: Math.abs(A),
            allowLess: A < 0,
            func: Q
        }), process.nextTick(function() {
            if (this._process(), this._paused && this._reads && this._reads.length > 0) this._paused = !1, this.emit("drain")
        }.bind(this))
    };
    PS.prototype.write = function(A, Q) {
        if (!this.writable) return this.emit("error", Error("Stream not writable")), !1;
        let B;
        if (Buffer.isBuffer(A)) B = A;
        else B = Buffer.from(A, Q || this._encoding);
        if (this._buffers.push(B), this._buffered += B.length, this._process(), this._reads && this._reads.length === 0) this._paused = !0;
        return this.writable && !this._paused
    };
    PS.prototype.end = function(A, Q) {
        if (A) this.write(A, Q);
        if (this.writable = !1, !this._buffers) return;
        if (this._buffers.length === 0) this._end();
        else this._buffers.push(null), this._process()
    };
    PS.prototype.destroySoon = PS.prototype.end;
    PS.prototype._end = function() {
        if (this._reads.length > 0) this.emit("error", Error("Unexpected end of input"));
        this.destroy()
    };
    PS.prototype.destroy = function() {
        if (!this._buffers) return;
        this.writable = !1, this._reads = null, this._buffers = null, this.emit("close")
    };
    PS.prototype._processReadAllowingLess = function(A) {
        this._reads.shift();
        let Q = this._buffers[0];
        if (Q.length > A.length) this._buffered -= A.length, this._buffers[0] = Q.slice(A.length), A.func.call(this, Q.slice(0, A.length));
        else this._buffered -= Q.length, this._buffers.shift(), A.func.call(this, Q)
    };
    PS.prototype._processRead = function(A) {
        this._reads.shift();
        let Q = 0,
            B = 0,
            G = Buffer.alloc(A.length);
        while (Q < A.length) {
            let Z = this._buffers[B++],
                Y = Math.min(Z.length, A.length - Q);
            if (Z.copy(G, Q, 0, Y), Q += Y, Y !== Z.length) this._buffers[--B] = Z.slice(Y)
        }
        if (B > 0) this._buffers.splice(0, B);
        this._buffered -= A.length, A.func.call(this, G)
    };
    PS.prototype._process = function() {
        try {
            while (this._buffered > 0 && this._reads && this._reads.length > 0) {
                let A = this._reads[0];
                if (A.allowLess) this._processReadAllowingLess(A);
                else if (this._buffered >= A.length) this._processRead(A);
                else break
            }
            if (this._buffers && !this.writable) this._end()
        } catch (A) {
            this.emit("error", A)
        }
    }
});
