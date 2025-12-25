var BZ9 = U((B57) => {
    var t37 = LA("util"),
        QZ9 = LA("stream"),
        e37 = RG9(),
        A57 = bG9(),
        Q57 = AZ9(),
        m$ = B57.PNG = function(A) {
            if (QZ9.call(this), A = A || {}, this.width = A.width | 0, this.height = A.height | 0, this.data = this.width > 0 && this.height > 0 ? Buffer.alloc(4 * this.width * this.height) : null, A.fill && this.data) this.data.fill(0);
            this.gamma = 0, this.readable = this.writable = !0, this._parser = new e37(A), this._parser.on("error", this.emit.bind(this, "error")), this._parser.on("close", this._handleClose.bind(this)), this._parser.on("metadata", this._metadata.bind(this)), this._parser.on("gamma", this._gamma.bind(this)), this._parser.on("parsed", function(Q) {
                this.data = Q, this.emit("parsed", Q)
            }.bind(this)), this._packer = new A57(A), this._packer.on("data", this.emit.bind(this, "data")), this._packer.on("end", this.emit.bind(this, "end")), this._parser.on("close", this._handleClose.bind(this)), this._packer.on("error", this.emit.bind(this, "error"))
        };
    t37.inherits(m$, QZ9);
    m$.sync = Q57;
    m$.prototype.pack = function() {
        if (!this.data || !this.data.length) return this.emit("error", "No data provided"), this;
        return process.nextTick(function() {
            this._packer.pack(this.data, this.width, this.height, this.gamma)
        }.bind(this)), this
    };
    m$.prototype.parse = function(A, Q) {
        if (Q) {
            let B, G;
            B = function(Z) {
                this.removeListener("error", G), this.data = Z, Q(null, this)
            }.bind(this), G = function(Z) {
                this.removeListener("parsed", B), Q(Z, null)
            }.bind(this), this.once("parsed", B), this.once("error", G)
        }
        return this.end(A), this
    };
    m$.prototype.write = function(A) {
        return this._parser.write(A), !0
    };
    m$.prototype.end = function(A) {
        this._parser.end(A)
    };
    m$.prototype._metadata = function(A) {
        this.width = A.width, this.height = A.height, this.emit("metadata", A)
    };
    m$.prototype._gamma = function(A) {
        this.gamma = A
    };
    m$.prototype._handleClose = function() {
        if (!this._parser.writable && !this._packer.readable) this.emit("close")
    };
    m$.bitblt = function(A, Q, B, G, Z, Y, J, X) {
        if (B |= 0, G |= 0, Z |= 0, Y |= 0, J |= 0, X |= 0, B > A.width || G > A.height || B + Z > A.width || G + Y > A.height) throw Error("bitblt reading outside image");
        if (J > Q.width || X > Q.height || J + Z > Q.width || X + Y > Q.height) throw Error("bitblt writing outside image");
        for (let I = 0; I < Y; I++) A.data.copy(Q.data, (X + I) * Q.width + J << 2, (G + I) * A.width + B << 2, (G + I) * A.width + B + Z << 2)
    };
    m$.prototype.bitblt = function(A, Q, B, G, Z, Y, J) {
        return m$.bitblt(this, A, Q, B, G, Z, Y, J), this
    };
    m$.adjustGamma = function(A) {
        if (A.gamma) {
            for (let Q = 0; Q < A.height; Q++)
                for (let B = 0; B < A.width; B++) {
                    let G = A.width * Q + B << 2;
                    for (let Z = 0; Z < 3; Z++) {
                        let Y = A.data[G + Z] / 255;
                        Y = Math.pow(Y, 0.45454545454545453 / A.gamma), A.data[G + Z] = Math.round(Y * 255)
                    }
                }
            A.gamma = 0
        }
    };
    m$.prototype.adjustGamma = function() {
        m$.adjustGamma(this)
    }
});
