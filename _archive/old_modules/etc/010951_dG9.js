var dG9 = U((bbA, mG9) => {
    var fG9 = LA("assert").ok,
        IFA = LA("zlib"),
        x37 = LA("util"),
        hG9 = LA("buffer").kMaxLength;

    function t4A(A) {
        if (!(this instanceof t4A)) return new t4A(A);
        if (A && A.chunkSize < IFA.Z_MIN_CHUNK) A.chunkSize = IFA.Z_MIN_CHUNK;
        if (IFA.Inflate.call(this, A), this._offset = this._offset === void 0 ? this._outOffset : this._offset, this._buffer = this._buffer || this._outBuffer, A && A.maxLength != null) this._maxLength = A.maxLength
    }

    function y37(A) {
        return new t4A(A)
    }

    function gG9(A, Q) {
        if (Q) process.nextTick(Q);
        if (!A._handle) return;
        A._handle.close(), A._handle = null
    }
    t4A.prototype._processChunk = function(A, Q, B) {
        if (typeof B === "function") return IFA.Inflate._processChunk.call(this, A, Q, B);
        let G = this,
            Z = A && A.length,
            Y = this._chunkSize - this._offset,
            J = this._maxLength,
            X = 0,
            I = [],
            W = 0,
            K;
        this.on("error", function(F) {
            K = F
        });

        function V(F, E) {
            if (G._hadError) return;
            let z = Y - E;
            if (fG9(z >= 0, "have should not go down"), z > 0) {
                let $ = G._buffer.slice(G._offset, G._offset + z);
                if (G._offset += z, $.length > J) $ = $.slice(0, J);
                if (I.push($), W += $.length, J -= $.length, J === 0) return !1
            }
            if (E === 0 || G._offset >= G._chunkSize) Y = G._chunkSize, G._offset = 0, G._buffer = Buffer.allocUnsafe(G._chunkSize);
            if (E === 0) return X += Z - F, Z = F, !0;
            return !1
        }
        fG9(this._handle, "zlib binding closed");
        let H;
        do H = this._handle.writeSync(Q, A, X, Z, this._buffer, this._offset, Y), H = H || this._writeState; while (!this._hadError && V(H[0], H[1]));
        if (this._hadError) throw K;
        if (W >= hG9) throw gG9(this), RangeError("Cannot create final Buffer. It would be larger than 0x" + hG9.toString(16) + " bytes");
        let D = Buffer.concat(I, W);
        return gG9(this), D
    };
    x37.inherits(t4A, IFA.Inflate);

    function v37(A, Q) {
        if (typeof Q === "string") Q = Buffer.from(Q);
        if (!(Q instanceof Buffer)) throw TypeError("Not a string or buffer");
        let B = A._finishFlushFlag;
        if (B == null) B = IFA.Z_FINISH;
        return A._processChunk(Q, B)
    }

    function uG9(A, Q) {
        return v37(new t4A(Q), A)
    }
    mG9.exports = bbA = uG9;
    bbA.Inflate = t4A;
    bbA.createInflate = y37;
    bbA.inflateSync = uG9
});
