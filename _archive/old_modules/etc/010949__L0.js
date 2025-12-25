var _L0 = U(($tY, xG9) => {
    var fz = XFA(),
        M37 = NL0(),
        R37 = jG9(),
        _37 = SG9(),
        j37 = LA("zlib"),
        Rs = xG9.exports = function(A) {
            if (this._options = A, A.deflateChunkSize = A.deflateChunkSize || 32768, A.deflateLevel = A.deflateLevel != null ? A.deflateLevel : 9, A.deflateStrategy = A.deflateStrategy != null ? A.deflateStrategy : 3, A.inputHasAlpha = A.inputHasAlpha != null ? A.inputHasAlpha : !0, A.deflateFactory = A.deflateFactory || j37.createDeflate, A.bitDepth = A.bitDepth || 8, A.colorType = typeof A.colorType === "number" ? A.colorType : fz.COLORTYPE_COLOR_ALPHA, A.inputColorType = typeof A.inputColorType === "number" ? A.inputColorType : fz.COLORTYPE_COLOR_ALPHA, [fz.COLORTYPE_GRAYSCALE, fz.COLORTYPE_COLOR, fz.COLORTYPE_COLOR_ALPHA, fz.COLORTYPE_ALPHA].indexOf(A.colorType) === -1) throw Error("option color type:" + A.colorType + " is not supported at present");
            if ([fz.COLORTYPE_GRAYSCALE, fz.COLORTYPE_COLOR, fz.COLORTYPE_COLOR_ALPHA, fz.COLORTYPE_ALPHA].indexOf(A.inputColorType) === -1) throw Error("option input color type:" + A.inputColorType + " is not supported at present");
            if (A.bitDepth !== 8 && A.bitDepth !== 16) throw Error("option bit depth:" + A.bitDepth + " is not supported at present")
        };
    Rs.prototype.getDeflateOptions = function() {
        return {
            chunkSize: this._options.deflateChunkSize,
            level: this._options.deflateLevel,
            strategy: this._options.deflateStrategy
        }
    };
    Rs.prototype.createDeflate = function() {
        return this._options.deflateFactory(this.getDeflateOptions())
    };
    Rs.prototype.filterData = function(A, Q, B) {
        let G = R37(A, Q, B, this._options),
            Z = fz.COLORTYPE_TO_BPP_MAP[this._options.colorType];
        return _37(G, Q, B, this._options, Z)
    };
    Rs.prototype._packChunk = function(A, Q) {
        let B = Q ? Q.length : 0,
            G = Buffer.alloc(B + 12);
        if (G.writeUInt32BE(B, 0), G.writeUInt32BE(A, 4), Q) Q.copy(G, 8);
        return G.writeInt32BE(M37.crc32(G.slice(4, G.length - 4)), G.length - 4), G
    };
    Rs.prototype.packGAMA = function(A) {
        let Q = Buffer.alloc(4);
        return Q.writeUInt32BE(Math.floor(A * fz.GAMMA_DIVISION), 0), this._packChunk(fz.TYPE_gAMA, Q)
    };
    Rs.prototype.packIHDR = function(A, Q) {
        let B = Buffer.alloc(13);
        return B.writeUInt32BE(A, 0), B.writeUInt32BE(Q, 4), B[8] = this._options.bitDepth, B[9] = this._options.colorType, B[10] = 0, B[11] = 0, B[12] = 0, this._packChunk(fz.TYPE_IHDR, B)
    };
    Rs.prototype.packIDAT = function(A) {
        return this._packChunk(fz.TYPE_IDAT, A)
    };
    Rs.prototype.packIEND = function() {
        return this._packChunk(fz.TYPE_IEND, null)
    }
});
