var uAQ = U((vb7, gAQ) => {
    var E14 = LA("util"),
        hAQ = LA("stream").Stream,
        fAQ = bAQ();
    gAQ.exports = QI;

    function QI() {
        this.writable = !1, this.readable = !0, this.dataSize = 0, this.maxDataSize = 2097152, this.pauseStreams = !0, this._released = !1, this._streams = [], this._currentStream = null, this._insideLoop = !1, this._pendingNext = !1
    }
    E14.inherits(QI, hAQ);
    QI.create = function(A) {
        var Q = new this;
        A = A || {};
        for (var B in A) Q[B] = A[B];
        return Q
    };
    QI.isStreamLike = function(A) {
        return typeof A !== "function" && typeof A !== "string" && typeof A !== "boolean" && typeof A !== "number" && !Buffer.isBuffer(A)
    };
    QI.prototype.append = function(A) {
        var Q = QI.isStreamLike(A);
        if (Q) {
            if (!(A instanceof fAQ)) {
                var B = fAQ.create(A, {
                    maxDataSize: 1 / 0,
                    pauseStream: this.pauseStreams
                });
                A.on("data", this._checkDataSize.bind(this)), A = B
            }
            if (this._handleErrors(A), this.pauseStreams) A.pause()
        }
        return this._streams.push(A), this
    };
    QI.prototype.pipe = function(A, Q) {
        return hAQ.prototype.pipe.call(this, A, Q), this.resume(), A
    };
    QI.prototype._getNext = function() {
        if (this._currentStream = null, this._insideLoop) {
            this._pendingNext = !0;
            return
        }
        this._insideLoop = !0;
        try {
            do this._pendingNext = !1, this._realGetNext(); while (this._pendingNext)
        } finally {
            this._insideLoop = !1
        }
    };
    QI.prototype._realGetNext = function() {
        var A = this._streams.shift();
        if (typeof A > "u") {
            this.end();
            return
        }
        if (typeof A !== "function") {
            this._pipeNext(A);
            return
        }
        var Q = A;
        Q(function(B) {
            var G = QI.isStreamLike(B);
            if (G) B.on("data", this._checkDataSize.bind(this)), this._handleErrors(B);
            this._pipeNext(B)
        }.bind(this))
    };
    QI.prototype._pipeNext = function(A) {
        this._currentStream = A;
        var Q = QI.isStreamLike(A);
        if (Q) {
            A.on("end", this._getNext.bind(this)), A.pipe(this, {
                end: !1
            });
            return
        }
        var B = A;
        this.write(B), this._getNext()
    };
    QI.prototype._handleErrors = function(A) {
        var Q = this;
        A.on("error", function(B) {
            Q._emitError(B)
        })
    };
    QI.prototype.write = function(A) {
        this.emit("data", A)
    };
    QI.prototype.pause = function() {
        if (!this.pauseStreams) return;
        if (this.pauseStreams && this._currentStream && typeof this._currentStream.pause == "function") this._currentStream.pause();
        this.emit("pause")
    };
    QI.prototype.resume = function() {
        if (!this._released) this._released = !0, this.writable = !0, this._getNext();
        if (this.pauseStreams && this._currentStream && typeof this._currentStream.resume == "function") this._currentStream.resume();
        this.emit("resume")
    };
    QI.prototype.end = function() {
        this._reset(), this.emit("end")
    };
    QI.prototype.destroy = function() {
        this._reset(), this.emit("close")
    };
    QI.prototype._reset = function() {
        this.writable = !1, this._streams = [], this._currentStream = null
    };
    QI.prototype._checkDataSize = function() {
        if (this._updateDataSize(), this.dataSize <= this.maxDataSize) return;
        var A = "DelayedStream#maxDataSize of " + this.maxDataSize + " bytes exceeded.";
        this._emitError(Error(A))
    };
    QI.prototype._updateDataSize = function() {
        this.dataSize = 0;
        var A = this;
        if (this._streams.forEach(function(Q) {
                if (!Q.dataSize) return;
                A.dataSize += Q.dataSize
            }), this._currentStream && this._currentStream.dataSize) this.dataSize += this._currentStream.dataSize
    };
    QI.prototype._emitError = function(A) {
        this._reset(), this.emit("error", A)
    }
});
