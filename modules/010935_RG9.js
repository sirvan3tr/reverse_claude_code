var RG9 = U((EtY, MG9) => {
    var I37 = LA("util"),
        RL0 = LA("zlib"),
        OG9 = zL0(),
        W37 = $G9(),
        K37 = LL0(),
        V37 = OL0(),
        H37 = ML0(),
        ob = MG9.exports = function(A) {
            OG9.call(this), this._parser = new K37(A, {
                read: this.read.bind(this),
                error: this._handleError.bind(this),
                metadata: this._handleMetaData.bind(this),
                gamma: this.emit.bind(this, "gamma"),
                palette: this._handlePalette.bind(this),
                transColor: this._handleTransColor.bind(this),
                finished: this._finished.bind(this),
                inflateData: this._inflateData.bind(this),
                simpleTransparency: this._simpleTransparency.bind(this),
                headersFinished: this._headersFinished.bind(this)
            }), this._options = A, this.writable = !0, this._parser.start()
        };
    I37.inherits(ob, OG9);
    ob.prototype._handleError = function(A) {
        if (this.emit("error", A), this.writable = !1, this.destroy(), this._inflate && this._inflate.destroy) this._inflate.destroy();
        if (this._filter) this._filter.destroy(), this._filter.on("error", function() {});
        this.errord = !0
    };
    ob.prototype._inflateData = function(A) {
        if (!this._inflate)
            if (this._bitmapInfo.interlace) this._inflate = RL0.createInflate(), this._inflate.on("error", this.emit.bind(this, "error")), this._filter.on("complete", this._complete.bind(this)), this._inflate.pipe(this._filter);
            else {
                let B = ((this._bitmapInfo.width * this._bitmapInfo.bpp * this._bitmapInfo.depth + 7 >> 3) + 1) * this._bitmapInfo.height,
                    G = Math.max(B, RL0.Z_MIN_CHUNK);
                this._inflate = RL0.createInflate({
                    chunkSize: G
                });
                let Z = B,
                    Y = this.emit.bind(this, "error");
                this._inflate.on("error", function(X) {
                    if (!Z) return;
                    Y(X)
                }), this._filter.on("complete", this._complete.bind(this));
                let J = this._filter.write.bind(this._filter);
                this._inflate.on("data", function(X) {
                    if (!Z) return;
                    if (X.length > Z) X = X.slice(0, Z);
                    Z -= X.length, J(X)
                }), this._inflate.on("end", this._filter.end.bind(this._filter))
            } this._inflate.write(A)
    };
    ob.prototype._handleMetaData = function(A) {
        this._metaData = A, this._bitmapInfo = Object.create(A), this._filter = new W37(this._bitmapInfo)
    };
    ob.prototype._handleTransColor = function(A) {
        this._bitmapInfo.transColor = A
    };
    ob.prototype._handlePalette = function(A) {
        this._bitmapInfo.palette = A
    };
    ob.prototype._simpleTransparency = function() {
        this._metaData.alpha = !0
    };
    ob.prototype._headersFinished = function() {
        this.emit("metadata", this._metaData)
    };
    ob.prototype._finished = function() {
        if (this.errord) return;
        if (!this._inflate) this.emit("error", "No Inflate block");
        else this._inflate.end()
    };
    ob.prototype._complete = function(A) {
        if (this.errord) return;
        let Q;
        try {
            let B = V37.dataToBitMap(A, this._bitmapInfo);
            Q = H37(B, this._bitmapInfo), B = null
        } catch (B) {
            this._handleError(B);
            return
        }
        this.emit("parsed", Q)
    }
});
