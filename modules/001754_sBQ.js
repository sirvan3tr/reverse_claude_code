var sBQ = U((xd7, rBQ) => {
    var oBQ = LA("stream").Stream;
    rBQ.exports = I24;

    function I24(A) {
        return {
            ReadStream: Q,
            WriteStream: B
        };

        function Q(G, Z) {
            if (!(this instanceof Q)) return new Q(G, Z);
            oBQ.call(this);
            var Y = this;
            this.path = G, this.fd = null, this.readable = !0, this.paused = !1, this.flags = "r", this.mode = 438, this.bufferSize = 65536, Z = Z || {};
            var J = Object.keys(Z);
            for (var X = 0, I = J.length; X < I; X++) {
                var W = J[X];
                this[W] = Z[W]
            }
            if (this.encoding) this.setEncoding(this.encoding);
            if (this.start !== void 0) {
                if (typeof this.start !== "number") throw TypeError("start must be a Number");
                if (this.end === void 0) this.end = 1 / 0;
                else if (typeof this.end !== "number") throw TypeError("end must be a Number");
                if (this.start > this.end) throw Error("start must be <= end");
                this.pos = this.start
            }
            if (this.fd !== null) {
                process.nextTick(function() {
                    Y._read()
                });
                return
            }
            A.open(this.path, this.flags, this.mode, function(K, V) {
                if (K) {
                    Y.emit("error", K), Y.readable = !1;
                    return
                }
                Y.fd = V, Y.emit("open", V), Y._read()
            })
        }

        function B(G, Z) {
            if (!(this instanceof B)) return new B(G, Z);
            oBQ.call(this), this.path = G, this.fd = null, this.writable = !0, this.flags = "w", this.encoding = "binary", this.mode = 438, this.bytesWritten = 0, Z = Z || {};
            var Y = Object.keys(Z);
            for (var J = 0, X = Y.length; J < X; J++) {
                var I = Y[J];
                this[I] = Z[I]
            }
            if (this.start !== void 0) {
                if (typeof this.start !== "number") throw TypeError("start must be a Number");
                if (this.start < 0) throw Error("start must be >= zero");
                this.pos = this.start
            }
            if (this.busy = !1, this._queue = [], this.fd === null) this._open = A.open, this._queue.push([this._open, this.path, this.flags, this.mode, void 0]), this.flush()
        }
    }
});
