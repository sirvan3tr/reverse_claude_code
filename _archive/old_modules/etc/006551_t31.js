var t31 = U((P8Z, U92) => {
    var tH = d8();
    U7();
    U92.exports = tH.cipher = tH.cipher || {};
    tH.cipher.algorithms = tH.cipher.algorithms || {};
    tH.cipher.createCipher = function(A, Q) {
        var B = A;
        if (typeof B === "string") {
            if (B = tH.cipher.getAlgorithm(B), B) B = B()
        }
        if (!B) throw Error("Unsupported algorithm: " + A);
        return new tH.cipher.BlockCipher({
            algorithm: B,
            key: Q,
            decrypt: !1
        })
    };
    tH.cipher.createDecipher = function(A, Q) {
        var B = A;
        if (typeof B === "string") {
            if (B = tH.cipher.getAlgorithm(B), B) B = B()
        }
        if (!B) throw Error("Unsupported algorithm: " + A);
        return new tH.cipher.BlockCipher({
            algorithm: B,
            key: Q,
            decrypt: !0
        })
    };
    tH.cipher.registerAlgorithm = function(A, Q) {
        A = A.toUpperCase(), tH.cipher.algorithms[A] = Q
    };
    tH.cipher.getAlgorithm = function(A) {
        if (A = A.toUpperCase(), A in tH.cipher.algorithms) return tH.cipher.algorithms[A];
        return null
    };
    var h70 = tH.cipher.BlockCipher = function(A) {
        this.algorithm = A.algorithm, this.mode = this.algorithm.mode, this.blockSize = this.mode.blockSize, this._finish = !1, this._input = null, this.output = null, this._op = A.decrypt ? this.mode.decrypt : this.mode.encrypt, this._decrypt = A.decrypt, this.algorithm.initialize(A)
    };
    h70.prototype.start = function(A) {
        A = A || {};
        var Q = {};
        for (var B in A) Q[B] = A[B];
        Q.decrypt = this._decrypt, this._finish = !1, this._input = tH.util.createBuffer(), this.output = A.output || tH.util.createBuffer(), this.mode.start(Q)
    };
    h70.prototype.update = function(A) {
        if (A) this._input.putBuffer(A);
        while (!this._op.call(this.mode, this._input, this.output, this._finish) && !this._finish);
        this._input.compact()
    };
    h70.prototype.finish = function(A) {
        if (A && (this.mode.name === "ECB" || this.mode.name === "CBC")) this.mode.pad = function(B) {
            return A(this.blockSize, B, !1)
        }, this.mode.unpad = function(B) {
            return A(this.blockSize, B, !0)
        };
        var Q = {};
        if (Q.decrypt = this._decrypt, Q.overflow = this._input.length() % this.blockSize, !this._decrypt && this.mode.pad) {
            if (!this.mode.pad(this._input, Q)) return !1
        }
        if (this._finish = !0, this.update(), this._decrypt && this.mode.unpad) {
            if (!this.mode.unpad(this.output, Q)) return !1
        }
        if (this.mode.afterFinish) {
            if (!this.mode.afterFinish(this.output, Q)) return !1
        }
        return !0
    }
});
