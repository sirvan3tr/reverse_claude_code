var bAQ = U((yb7, kAQ) => {
    var vAQ = LA("stream").Stream,
        F14 = LA("util");
    kAQ.exports = Vj;

    function Vj() {
        this.source = null, this.dataSize = 0, this.maxDataSize = 1048576, this.pauseStream = !0, this._maxDataSizeExceeded = !1, this._released = !1, this._bufferedEvents = []
    }
    F14.inherits(Vj, vAQ);
    Vj.create = function(A, Q) {
        var B = new this;
        Q = Q || {};
        for (var G in Q) B[G] = Q[G];
        B.source = A;
        var Z = A.emit;
        if (A.emit = function() {
                return B._handleEmit(arguments), Z.apply(A, arguments)
            }, A.on("error", function() {}), B.pauseStream) A.pause();
        return B
    };
    Object.defineProperty(Vj.prototype, "readable", {
        configurable: !0,
        enumerable: !0,
        get: function() {
            return this.source.readable
        }
    });
    Vj.prototype.setEncoding = function() {
        return this.source.setEncoding.apply(this.source, arguments)
    };
    Vj.prototype.resume = function() {
        if (!this._released) this.release();
        this.source.resume()
    };
    Vj.prototype.pause = function() {
        this.source.pause()
    };
    Vj.prototype.release = function() {
        this._released = !0, this._bufferedEvents.forEach(function(A) {
            this.emit.apply(this, A)
        }.bind(this)), this._bufferedEvents = []
    };
    Vj.prototype.pipe = function() {
        var A = vAQ.prototype.pipe.apply(this, arguments);
        return this.resume(), A
    };
    Vj.prototype._handleEmit = function(A) {
        if (this._released) {
            this.emit.apply(this, A);
            return
        }
        if (A[0] === "data") this.dataSize += A[1].length, this._checkIfMaxDataSizeExceeded();
        this._bufferedEvents.push(A)
    };
    Vj.prototype._checkIfMaxDataSizeExceeded = function() {
        if (this._maxDataSizeExceeded) return;
        if (this.dataSize <= this.maxDataSize) return;
        this._maxDataSizeExceeded = !0;
        var A = "DelayedStream#maxDataSize of " + this.maxDataSize + " bytes exceeded.";
        this.emit("error", Error(A))
    }
});
