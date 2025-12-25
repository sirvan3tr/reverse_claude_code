var u70 = U((S8Z, w92) => {
    var eH = d8();
    U7();
    eH.cipher = eH.cipher || {};
    var A5 = w92.exports = eH.cipher.modes = eH.cipher.modes || {};
    A5.ecb = function(A) {
        A = A || {}, this.name = "ECB", this.cipher = A.cipher, this.blockSize = A.blockSize || 16, this._ints = this.blockSize / 4, this._inBlock = Array(this._ints), this._outBlock = Array(this._ints)
    };
    A5.ecb.prototype.start = function(A) {};
    A5.ecb.prototype.encrypt = function(A, Q, B) {
        if (A.length() < this.blockSize && !(B && A.length() > 0)) return !0;
        for (var G = 0; G < this._ints; ++G) this._inBlock[G] = A.getInt32();
        this.cipher.encrypt(this._inBlock, this._outBlock);
        for (var G = 0; G < this._ints; ++G) Q.putInt32(this._outBlock[G])
    };
    A5.ecb.prototype.decrypt = function(A, Q, B) {
        if (A.length() < this.blockSize && !(B && A.length() > 0)) return !0;
        for (var G = 0; G < this._ints; ++G) this._inBlock[G] = A.getInt32();
        this.cipher.decrypt(this._inBlock, this._outBlock);
        for (var G = 0; G < this._ints; ++G) Q.putInt32(this._outBlock[G])
    };
    A5.ecb.prototype.pad = function(A, Q) {
        var B = A.length() === this.blockSize ? this.blockSize : this.blockSize - A.length();
        return A.fillWithByte(B, B), !0
    };
    A5.ecb.prototype.unpad = function(A, Q) {
        if (Q.overflow > 0) return !1;
        var B = A.length(),
            G = A.at(B - 1);
        if (G > this.blockSize << 2) return !1;
        return A.truncate(G), !0
    };
    A5.cbc = function(A) {
        A = A || {}, this.name = "CBC", this.cipher = A.cipher, this.blockSize = A.blockSize || 16, this._ints = this.blockSize / 4, this._inBlock = Array(this._ints), this._outBlock = Array(this._ints)
    };
    A5.cbc.prototype.start = function(A) {
        if (A.iv === null) {
            if (!this._prev) throw Error("Invalid IV parameter.");
            this._iv = this._prev.slice(0)
        } else if (!("iv" in A)) throw Error("Invalid IV parameter.");
        else this._iv = e31(A.iv, this.blockSize), this._prev = this._iv.slice(0)
    };
    A5.cbc.prototype.encrypt = function(A, Q, B) {
        if (A.length() < this.blockSize && !(B && A.length() > 0)) return !0;
        for (var G = 0; G < this._ints; ++G) this._inBlock[G] = this._prev[G] ^ A.getInt32();
        this.cipher.encrypt(this._inBlock, this._outBlock);
        for (var G = 0; G < this._ints; ++G) Q.putInt32(this._outBlock[G]);
        this._prev = this._outBlock
    };
    A5.cbc.prototype.decrypt = function(A, Q, B) {
        if (A.length() < this.blockSize && !(B && A.length() > 0)) return !0;
        for (var G = 0; G < this._ints; ++G) this._inBlock[G] = A.getInt32();
        this.cipher.decrypt(this._inBlock, this._outBlock);
        for (var G = 0; G < this._ints; ++G) Q.putInt32(this._prev[G] ^ this._outBlock[G]);
        this._prev = this._inBlock.slice(0)
    };
    A5.cbc.prototype.pad = function(A, Q) {
        var B = A.length() === this.blockSize ? this.blockSize : this.blockSize - A.length();
        return A.fillWithByte(B, B), !0
    };
    A5.cbc.prototype.unpad = function(A, Q) {
        if (Q.overflow > 0) return !1;
        var B = A.length(),
            G = A.at(B - 1);
        if (G > this.blockSize << 2) return !1;
        return A.truncate(G), !0
    };
    A5.cfb = function(A) {
        A = A || {}, this.name = "CFB", this.cipher = A.cipher, this.blockSize = A.blockSize || 16, this._ints = this.blockSize / 4, this._inBlock = null, this._outBlock = Array(this._ints), this._partialBlock = Array(this._ints), this._partialOutput = eH.util.createBuffer(), this._partialBytes = 0
    };
    A5.cfb.prototype.start = function(A) {
        if (!("iv" in A)) throw Error("Invalid IV parameter.");
        this._iv = e31(A.iv, this.blockSize), this._inBlock = this._iv.slice(0), this._partialBytes = 0
    };
    A5.cfb.prototype.encrypt = function(A, Q, B) {
        var G = A.length();
        if (G === 0) return !0;
        if (this.cipher.encrypt(this._inBlock, this._outBlock), this._partialBytes === 0 && G >= this.blockSize) {
            for (var Z = 0; Z < this._ints; ++Z) this._inBlock[Z] = A.getInt32() ^ this._outBlock[Z], Q.putInt32(this._inBlock[Z]);
            return
        }
        var Y = (this.blockSize - G) % this.blockSize;
        if (Y > 0) Y = this.blockSize - Y;
        this._partialOutput.clear();
        for (var Z = 0; Z < this._ints; ++Z) this._partialBlock[Z] = A.getInt32() ^ this._outBlock[Z], this._partialOutput.putInt32(this._partialBlock[Z]);
        if (Y > 0) A.read -= this.blockSize;
        else
            for (var Z = 0; Z < this._ints; ++Z) this._inBlock[Z] = this._partialBlock[Z];
        if (this._partialBytes > 0) this._partialOutput.getBytes(this._partialBytes);
        if (Y > 0 && !B) return Q.putBytes(this._partialOutput.getBytes(Y - this._partialBytes)), this._partialBytes = Y, !0;
        Q.putBytes(this._partialOutput.getBytes(G - this._partialBytes)), this._partialBytes = 0
    };
    A5.cfb.prototype.decrypt = function(A, Q, B) {
        var G = A.length();
        if (G === 0) return !0;
        if (this.cipher.encrypt(this._inBlock, this._outBlock), this._partialBytes === 0 && G >= this.blockSize) {
            for (var Z = 0; Z < this._ints; ++Z) this._inBlock[Z] = A.getInt32(), Q.putInt32(this._inBlock[Z] ^ this._outBlock[Z]);
            return
        }
        var Y = (this.blockSize - G) % this.blockSize;
        if (Y > 0) Y = this.blockSize - Y;
        this._partialOutput.clear();
        for (var Z = 0; Z < this._ints; ++Z) this._partialBlock[Z] = A.getInt32(), this._partialOutput.putInt32(this._partialBlock[Z] ^ this._outBlock[Z]);
        if (Y > 0) A.read -= this.blockSize;
        else
            for (var Z = 0; Z < this._ints; ++Z) this._inBlock[Z] = this._partialBlock[Z];
        if (this._partialBytes > 0) this._partialOutput.getBytes(this._partialBytes);
        if (Y > 0 && !B) return Q.putBytes(this._partialOutput.getBytes(Y - this._partialBytes)), this._partialBytes = Y, !0;
        Q.putBytes(this._partialOutput.getBytes(G - this._partialBytes)), this._partialBytes = 0
    };
    A5.ofb = function(A) {
        A = A || {}, this.name = "OFB", this.cipher = A.cipher, this.blockSize = A.blockSize || 16, this._ints = this.blockSize / 4, this._inBlock = null, this._outBlock = Array(this._ints), this._partialOutput = eH.util.createBuffer(), this._partialBytes = 0
    };
    A5.ofb.prototype.start = function(A) {
        if (!("iv" in A)) throw Error("Invalid IV parameter.");
        this._iv = e31(A.iv, this.blockSize), this._inBlock = this._iv.slice(0), this._partialBytes = 0
    };
    A5.ofb.prototype.encrypt = function(A, Q, B) {
        var G = A.length();
        if (A.length() === 0) return !0;
        if (this.cipher.encrypt(this._inBlock, this._outBlock), this._partialBytes === 0 && G >= this.blockSize) {
            for (var Z = 0; Z < this._ints; ++Z) Q.putInt32(A.getInt32() ^ this._outBlock[Z]), this._inBlock[Z] = this._outBlock[Z];
            return
        }
        var Y = (this.blockSize - G) % this.blockSize;
        if (Y > 0) Y = this.blockSize - Y;
        this._partialOutput.clear();
        for (var Z = 0; Z < this._ints; ++Z) this._partialOutput.putInt32(A.getInt32() ^ this._outBlock[Z]);
        if (Y > 0) A.read -= this.blockSize;
        else
            for (var Z = 0; Z < this._ints; ++Z) this._inBlock[Z] = this._outBlock[Z];
        if (this._partialBytes > 0) this._partialOutput.getBytes(this._partialBytes);
        if (Y > 0 && !B) return Q.putBytes(this._partialOutput.getBytes(Y - this._partialBytes)), this._partialBytes = Y, !0;
        Q.putBytes(this._partialOutput.getBytes(G - this._partialBytes)), this._partialBytes = 0
    };
    A5.ofb.prototype.decrypt = A5.ofb.prototype.encrypt;
    A5.ctr = function(A) {
        A = A || {}, this.name = "CTR", this.cipher = A.cipher, this.blockSize = A.blockSize || 16, this._ints = this.blockSize / 4, this._inBlock = null, this._outBlock = Array(this._ints), this._partialOutput = eH.util.createBuffer(), this._partialBytes = 0
    };
    A5.ctr.prototype.start = function(A) {
        if (!("iv" in A)) throw Error("Invalid IV parameter.");
        this._iv = e31(A.iv, this.blockSize), this._inBlock = this._iv.slice(0), this._partialBytes = 0
    };
    A5.ctr.prototype.encrypt = function(A, Q, B) {
        var G = A.length();
        if (G === 0) return !0;
        if (this.cipher.encrypt(this._inBlock, this._outBlock), this._partialBytes === 0 && G >= this.blockSize)
            for (var Z = 0; Z < this._ints; ++Z) Q.putInt32(A.getInt32() ^ this._outBlock[Z]);
        else {
            var Y = (this.blockSize - G) % this.blockSize;
            if (Y > 0) Y = this.blockSize - Y;
            this._partialOutput.clear();
            for (var Z = 0; Z < this._ints; ++Z) this._partialOutput.putInt32(A.getInt32() ^ this._outBlock[Z]);
            if (Y > 0) A.read -= this.blockSize;
            if (this._partialBytes > 0) this._partialOutput.getBytes(this._partialBytes);
            if (Y > 0 && !B) return Q.putBytes(this._partialOutput.getBytes(Y - this._partialBytes)), this._partialBytes = Y, !0;
            Q.putBytes(this._partialOutput.getBytes(G - this._partialBytes)), this._partialBytes = 0
        }
        A51(this._inBlock)
    };
    A5.ctr.prototype.decrypt = A5.ctr.prototype.encrypt;
    A5.gcm = function(A) {
        A = A || {}, this.name = "GCM", this.cipher = A.cipher, this.blockSize = A.blockSize || 16, this._ints = this.blockSize / 4, this._inBlock = Array(this._ints), this._outBlock = Array(this._ints), this._partialOutput = eH.util.createBuffer(), this._partialBytes = 0, this._R = 3774873600
    };
    A5.gcm.prototype.start = function(A) {
        if (!("iv" in A)) throw Error("Invalid IV parameter.");
        var Q = eH.util.createBuffer(A.iv);
        this._cipherLength = 0;
        var B;
        if ("additionalData" in A) B = eH.util.createBuffer(A.additionalData);
        else B = eH.util.createBuffer();
        if ("tagLength" in A) this._tagLength = A.tagLength;
        else this._tagLength = 128;
        if (this._tag = null, A.decrypt) {
            if (this._tag = eH.util.createBuffer(A.tag).getBytes(), this._tag.length !== this._tagLength / 8) throw Error("Authentication tag does not match tag length.")
        }
        this._hashBlock = Array(this._ints), this.tag = null, this._hashSubkey = Array(this._ints), this.cipher.encrypt([0, 0, 0, 0], this._hashSubkey), this.componentBits = 4, this._m = this.generateHashTable(this._hashSubkey, this.componentBits);
        var G = Q.length();
        if (G === 12) this._j0 = [Q.getInt32(), Q.getInt32(), Q.getInt32(), 1];
        else {
            this._j0 = [0, 0, 0, 0];
            while (Q.length() > 0) this._j0 = this.ghash(this._hashSubkey, this._j0, [Q.getInt32(), Q.getInt32(), Q.getInt32(), Q.getInt32()]);
            this._j0 = this.ghash(this._hashSubkey, this._j0, [0, 0].concat(g70(G * 8)))
        }
        this._inBlock = this._j0.slice(0), A51(this._inBlock), this._partialBytes = 0, B = eH.util.createBuffer(B), this._aDataLength = g70(B.length() * 8);
        var Z = B.length() % this.blockSize;
        if (Z) B.fillWithByte(0, this.blockSize - Z);
        this._s = [0, 0, 0, 0];
        while (B.length() > 0) this._s = this.ghash(this._hashSubkey, this._s, [B.getInt32(), B.getInt32(), B.getInt32(), B.getInt32()])
    };
    A5.gcm.prototype.encrypt = function(A, Q, B) {
        var G = A.length();
        if (G === 0) return !0;
        if (this.cipher.encrypt(this._inBlock, this._outBlock), this._partialBytes === 0 && G >= this.blockSize) {
            for (var Z = 0; Z < this._ints; ++Z) Q.putInt32(this._outBlock[Z] ^= A.getInt32());
            this._cipherLength += this.blockSize
        } else {
            var Y = (this.blockSize - G) % this.blockSize;
            if (Y > 0) Y = this.blockSize - Y;
            this._partialOutput.clear();
            for (var Z = 0; Z < this._ints; ++Z) this._partialOutput.putInt32(A.getInt32() ^ this._outBlock[Z]);
            if (Y <= 0 || B) {
                if (B) {
                    var J = G % this.blockSize;
                    this._cipherLength += J, this._partialOutput.truncate(this.blockSize - J)
                } else this._cipherLength += this.blockSize;
                for (var Z = 0; Z < this._ints; ++Z) this._outBlock[Z] = this._partialOutput.getInt32();
                this._partialOutput.read -= this.blockSize
            }
            if (this._partialBytes > 0) this._partialOutput.getBytes(this._partialBytes);
            if (Y > 0 && !B) return A.read -= this.blockSize, Q.putBytes(this._partialOutput.getBytes(Y - this._partialBytes)), this._partialBytes = Y, !0;
            Q.putBytes(this._partialOutput.getBytes(G - this._partialBytes)), this._partialBytes = 0
        }
        this._s = this.ghash(this._hashSubkey, this._s, this._outBlock), A51(this._inBlock)
    };
    A5.gcm.prototype.decrypt = function(A, Q, B) {
        var G = A.length();
        if (G < this.blockSize && !(B && G > 0)) return !0;
        this.cipher.encrypt(this._inBlock, this._outBlock), A51(this._inBlock), this._hashBlock[0] = A.getInt32(), this._hashBlock[1] = A.getInt32(), this._hashBlock[2] = A.getInt32(), this._hashBlock[3] = A.getInt32(), this._s = this.ghash(this._hashSubkey, this._s, this._hashBlock);
        for (var Z = 0; Z < this._ints; ++Z) Q.putInt32(this._outBlock[Z] ^ this._hashBlock[Z]);
        if (G < this.blockSize) this._cipherLength += G % this.blockSize;
        else this._cipherLength += this.blockSize
    };
    A5.gcm.prototype.afterFinish = function(A, Q) {
        var B = !0;
        if (Q.decrypt && Q.overflow) A.truncate(this.blockSize - Q.overflow);
        this.tag = eH.util.createBuffer();
        var G = this._aDataLength.concat(g70(this._cipherLength * 8));
        this._s = this.ghash(this._hashSubkey, this._s, G);
        var Z = [];
        this.cipher.encrypt(this._j0, Z);
        for (var Y = 0; Y < this._ints; ++Y) this.tag.putInt32(this._s[Y] ^ Z[Y]);
        if (this.tag.truncate(this.tag.length() % (this._tagLength / 8)), Q.decrypt && this.tag.bytes() !== this._tag) B = !1;
        return B
    };
    A5.gcm.prototype.multiply = function(A, Q) {
        var B = [0, 0, 0, 0],
            G = Q.slice(0);
        for (var Z = 0; Z < 128; ++Z) {
            var Y = A[Z / 32 | 0] & 1 << 31 - Z % 32;
            if (Y) B[0] ^= G[0], B[1] ^= G[1], B[2] ^= G[2], B[3] ^= G[3];
            this.pow(G, G)
        }
        return B
    };
    A5.gcm.prototype.pow = function(A, Q) {
        var B = A[3] & 1;
        for (var G = 3; G > 0; --G) Q[G] = A[G] >>> 1 | (A[G - 1] & 1) << 31;
        if (Q[0] = A[0] >>> 1, B) Q[0] ^= this._R
    };
    A5.gcm.prototype.tableMultiply = function(A) {
        var Q = [0, 0, 0, 0];
        for (var B = 0; B < 32; ++B) {
            var G = B / 8 | 0,
                Z = A[G] >>> (7 - B % 8) * 4 & 15,
                Y = this._m[B][Z];
            Q[0] ^= Y[0], Q[1] ^= Y[1], Q[2] ^= Y[2], Q[3] ^= Y[3]
        }
        return Q
    };
    A5.gcm.prototype.ghash = function(A, Q, B) {
        return Q[0] ^= B[0], Q[1] ^= B[1], Q[2] ^= B[2], Q[3] ^= B[3], this.tableMultiply(Q)
    };
    A5.gcm.prototype.generateHashTable = function(A, Q) {
        var B = 8 / Q,
            G = 4 * B,
            Z = 16 * B,
            Y = Array(Z);
        for (var J = 0; J < Z; ++J) {
            var X = [0, 0, 0, 0],
                I = J / G | 0,
                W = (G - 1 - J % G) * Q;
            X[I] = 1 << Q - 1 << W, Y[J] = this.generateSubHashTable(this.multiply(X, A), Q)
        }
        return Y
    };
    A5.gcm.prototype.generateSubHashTable = function(A, Q) {
        var B = 1 << Q,
            G = B >>> 1,
            Z = Array(B);
        Z[G] = A.slice(0);
        var Y = G >>> 1;
        while (Y > 0) this.pow(Z[2 * Y], Z[Y] = []), Y >>= 1;
        Y = 2;
        while (Y < G) {
            for (var J = 1; J < Y; ++J) {
                var X = Z[Y],
                    I = Z[J];
                Z[Y + J] = [X[0] ^ I[0], X[1] ^ I[1], X[2] ^ I[2], X[3] ^ I[3]]
            }
            Y *= 2
        }
        Z[0] = [0, 0, 0, 0];
        for (Y = G + 1; Y < B; ++Y) {
            var W = Z[Y ^ G];
            Z[Y] = [A[0] ^ W[0], A[1] ^ W[1], A[2] ^ W[2], A[3] ^ W[3]]
        }
        return Z
    };

    function e31(A, Q) {
        if (typeof A === "string") A = eH.util.createBuffer(A);
        if (eH.util.isArray(A) && A.length > 4) {
            var B = A;
            A = eH.util.createBuffer();
            for (var G = 0; G < B.length; ++G) A.putByte(B[G])
        }
        if (A.length() < Q) throw Error("Invalid IV length; got " + A.length() + " bytes and expected " + Q + " bytes.");
        if (!eH.util.isArray(A)) {
            var Z = [],
                Y = Q / 4;
            for (var G = 0; G < Y; ++G) Z.push(A.getInt32());
            A = Z
        }
        return A
    }

    function A51(A) {
        A[A.length - 1] = A[A.length - 1] + 1 & 4294967295
    }

    function g70(A) {
        return [A / 4294967296 | 0, A & 4294967295]
    }
});
