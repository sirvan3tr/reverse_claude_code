var U7 = U((T8Z, $92) => {
    var E92 = d8(),
        z92 = F92(),
        r1 = $92.exports = E92.util = E92.util || {};
    (function() {
        if (typeof process < "u" && process.nextTick) {
            if (r1.nextTick = process.nextTick, typeof setImmediate === "function") r1.setImmediate = setImmediate;
            else r1.setImmediate = r1.nextTick;
            return
        }
        if (typeof setImmediate === "function") {
            r1.setImmediate = function() {
                return setImmediate.apply(void 0, arguments)
            }, r1.nextTick = function(X) {
                return setImmediate(X)
            };
            return
        }
        if (r1.setImmediate = function(X) {
                setTimeout(X, 0)
            }, typeof window < "u" && typeof window.postMessage === "function") {
            let X = function(I) {
                if (I.source === window && I.data === A) {
                    I.stopPropagation();
                    var W = Q.slice();
                    Q.length = 0, W.forEach(function(K) {
                        K()
                    })
                }
            };
            var J = X,
                A = "forge.setImmediate",
                Q = [];
            r1.setImmediate = function(I) {
                if (Q.push(I), Q.length === 1) window.postMessage(A, "*")
            }, window.addEventListener("message", X, !0)
        }
        if (typeof MutationObserver < "u") {
            var B = Date.now(),
                G = !0,
                Z = document.createElement("div"),
                Q = [];
            new MutationObserver(function() {
                var I = Q.slice();
                Q.length = 0, I.forEach(function(W) {
                    W()
                })
            }).observe(Z, {
                attributes: !0
            });
            var Y = r1.setImmediate;
            r1.setImmediate = function(I) {
                if (Date.now() - B > 15) B = Date.now(), Y(I);
                else if (Q.push(I), Q.length === 1) Z.setAttribute("a", G = !G)
            }
        }
        r1.nextTick = r1.setImmediate
    })();
    r1.isNodejs = typeof process < "u" && process.versions && process.versions.node;
    r1.globalScope = function() {
        if (r1.isNodejs) return global;
        return typeof self > "u" ? window : self
    }();
    r1.isArray = Array.isArray || function(A) {
        return Object.prototype.toString.call(A) === "[object Array]"
    };
    r1.isArrayBuffer = function(A) {
        return typeof ArrayBuffer < "u" && A instanceof ArrayBuffer
    };
    r1.isArrayBufferView = function(A) {
        return A && r1.isArrayBuffer(A.buffer) && A.byteLength !== void 0
    };

    function APA(A) {
        if (!(A === 8 || A === 16 || A === 24 || A === 32)) throw Error("Only 8, 16, 24, or 32 bits supported: " + A)
    }
    r1.ByteBuffer = k70;

    function k70(A) {
        if (this.data = "", this.read = 0, typeof A === "string") this.data = A;
        else if (r1.isArrayBuffer(A) || r1.isArrayBufferView(A))
            if (typeof Buffer < "u" && A instanceof Buffer) this.data = A.toString("binary");
            else {
                var Q = new Uint8Array(A);
                try {
                    this.data = String.fromCharCode.apply(null, Q)
                } catch (G) {
                    for (var B = 0; B < Q.length; ++B) this.putByte(Q[B])
                }
            }
        else if (A instanceof k70 || typeof A === "object" && typeof A.data === "string" && typeof A.read === "number") this.data = A.data, this.read = A.read;
        this._constructedStringLength = 0
    }
    r1.ByteStringBuffer = k70;
    var ZB5 = 4096;
    r1.ByteStringBuffer.prototype._optimizeConstructedString = function(A) {
        if (this._constructedStringLength += A, this._constructedStringLength > ZB5) this.data.substr(0, 1), this._constructedStringLength = 0
    };
    r1.ByteStringBuffer.prototype.length = function() {
        return this.data.length - this.read
    };
    r1.ByteStringBuffer.prototype.isEmpty = function() {
        return this.length() <= 0
    };
    r1.ByteStringBuffer.prototype.putByte = function(A) {
        return this.putBytes(String.fromCharCode(A))
    };
    r1.ByteStringBuffer.prototype.fillWithByte = function(A, Q) {
        A = String.fromCharCode(A);
        var B = this.data;
        while (Q > 0) {
            if (Q & 1) B += A;
            if (Q >>>= 1, Q > 0) A += A
        }
        return this.data = B, this._optimizeConstructedString(Q), this
    };
    r1.ByteStringBuffer.prototype.putBytes = function(A) {
        return this.data += A, this._optimizeConstructedString(A.length), this
    };
    r1.ByteStringBuffer.prototype.putString = function(A) {
        return this.putBytes(r1.encodeUtf8(A))
    };
    r1.ByteStringBuffer.prototype.putInt16 = function(A) {
        return this.putBytes(String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A & 255))
    };
    r1.ByteStringBuffer.prototype.putInt24 = function(A) {
        return this.putBytes(String.fromCharCode(A >> 16 & 255) + String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A & 255))
    };
    r1.ByteStringBuffer.prototype.putInt32 = function(A) {
        return this.putBytes(String.fromCharCode(A >> 24 & 255) + String.fromCharCode(A >> 16 & 255) + String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A & 255))
    };
    r1.ByteStringBuffer.prototype.putInt16Le = function(A) {
        return this.putBytes(String.fromCharCode(A & 255) + String.fromCharCode(A >> 8 & 255))
    };
    r1.ByteStringBuffer.prototype.putInt24Le = function(A) {
        return this.putBytes(String.fromCharCode(A & 255) + String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A >> 16 & 255))
    };
    r1.ByteStringBuffer.prototype.putInt32Le = function(A) {
        return this.putBytes(String.fromCharCode(A & 255) + String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A >> 16 & 255) + String.fromCharCode(A >> 24 & 255))
    };
    r1.ByteStringBuffer.prototype.putInt = function(A, Q) {
        APA(Q);
        var B = "";
        do Q -= 8, B += String.fromCharCode(A >> Q & 255); while (Q > 0);
        return this.putBytes(B)
    };
    r1.ByteStringBuffer.prototype.putSignedInt = function(A, Q) {
        if (A < 0) A += 2 << Q - 1;
        return this.putInt(A, Q)
    };
    r1.ByteStringBuffer.prototype.putBuffer = function(A) {
        return this.putBytes(A.getBytes())
    };
    r1.ByteStringBuffer.prototype.getByte = function() {
        return this.data.charCodeAt(this.read++)
    };
    r1.ByteStringBuffer.prototype.getInt16 = function() {
        var A = this.data.charCodeAt(this.read) << 8 ^ this.data.charCodeAt(this.read + 1);
        return this.read += 2, A
    };
    r1.ByteStringBuffer.prototype.getInt24 = function() {
        var A = this.data.charCodeAt(this.read) << 16 ^ this.data.charCodeAt(this.read + 1) << 8 ^ this.data.charCodeAt(this.read + 2);
        return this.read += 3, A
    };
    r1.ByteStringBuffer.prototype.getInt32 = function() {
        var A = this.data.charCodeAt(this.read) << 24 ^ this.data.charCodeAt(this.read + 1) << 16 ^ this.data.charCodeAt(this.read + 2) << 8 ^ this.data.charCodeAt(this.read + 3);
        return this.read += 4, A
    };
    r1.ByteStringBuffer.prototype.getInt16Le = function() {
        var A = this.data.charCodeAt(this.read) ^ this.data.charCodeAt(this.read + 1) << 8;
        return this.read += 2, A
    };
    r1.ByteStringBuffer.prototype.getInt24Le = function() {
        var A = this.data.charCodeAt(this.read) ^ this.data.charCodeAt(this.read + 1) << 8 ^ this.data.charCodeAt(this.read + 2) << 16;
        return this.read += 3, A
    };
    r1.ByteStringBuffer.prototype.getInt32Le = function() {
        var A = this.data.charCodeAt(this.read) ^ this.data.charCodeAt(this.read + 1) << 8 ^ this.data.charCodeAt(this.read + 2) << 16 ^ this.data.charCodeAt(this.read + 3) << 24;
        return this.read += 4, A
    };
    r1.ByteStringBuffer.prototype.getInt = function(A) {
        APA(A);
        var Q = 0;
        do Q = (Q << 8) + this.data.charCodeAt(this.read++), A -= 8; while (A > 0);
        return Q
    };
    r1.ByteStringBuffer.prototype.getSignedInt = function(A) {
        var Q = this.getInt(A),
            B = 2 << A - 2;
        if (Q >= B) Q -= B << 1;
        return Q
    };
    r1.ByteStringBuffer.prototype.getBytes = function(A) {
        var Q;
        if (A) A = Math.min(this.length(), A), Q = this.data.slice(this.read, this.read + A), this.read += A;
        else if (A === 0) Q = "";
        else Q = this.read === 0 ? this.data : this.data.slice(this.read), this.clear();
        return Q
    };
    r1.ByteStringBuffer.prototype.bytes = function(A) {
        return typeof A > "u" ? this.data.slice(this.read) : this.data.slice(this.read, this.read + A)
    };
    r1.ByteStringBuffer.prototype.at = function(A) {
        return this.data.charCodeAt(this.read + A)
    };
    r1.ByteStringBuffer.prototype.setAt = function(A, Q) {
        return this.data = this.data.substr(0, this.read + A) + String.fromCharCode(Q) + this.data.substr(this.read + A + 1), this
    };
    r1.ByteStringBuffer.prototype.last = function() {
        return this.data.charCodeAt(this.data.length - 1)
    };
    r1.ByteStringBuffer.prototype.copy = function() {
        var A = r1.createBuffer(this.data);
        return A.read = this.read, A
    };
    r1.ByteStringBuffer.prototype.compact = function() {
        if (this.read > 0) this.data = this.data.slice(this.read), this.read = 0;
        return this
    };
    r1.ByteStringBuffer.prototype.clear = function() {
        return this.data = "", this.read = 0, this
    };
    r1.ByteStringBuffer.prototype.truncate = function(A) {
        var Q = Math.max(0, this.length() - A);
        return this.data = this.data.substr(this.read, Q), this.read = 0, this
    };
    r1.ByteStringBuffer.prototype.toHex = function() {
        var A = "";
        for (var Q = this.read; Q < this.data.length; ++Q) {
            var B = this.data.charCodeAt(Q);
            if (B < 16) A += "0";
            A += B.toString(16)
        }
        return A
    };
    r1.ByteStringBuffer.prototype.toString = function() {
        return r1.decodeUtf8(this.bytes())
    };

    function YB5(A, Q) {
        Q = Q || {}, this.read = Q.readOffset || 0, this.growSize = Q.growSize || 1024;
        var B = r1.isArrayBuffer(A),
            G = r1.isArrayBufferView(A);
        if (B || G) {
            if (B) this.data = new DataView(A);
            else this.data = new DataView(A.buffer, A.byteOffset, A.byteLength);
            this.write = "writeOffset" in Q ? Q.writeOffset : this.data.byteLength;
            return
        }
        if (this.data = new DataView(new ArrayBuffer(0)), this.write = 0, A !== null && A !== void 0) this.putBytes(A);
        if ("writeOffset" in Q) this.write = Q.writeOffset
    }
    r1.DataBuffer = YB5;
    r1.DataBuffer.prototype.length = function() {
        return this.write - this.read
    };
    r1.DataBuffer.prototype.isEmpty = function() {
        return this.length() <= 0
    };
    r1.DataBuffer.prototype.accommodate = function(A, Q) {
        if (this.length() >= A) return this;
        Q = Math.max(Q || this.growSize, A);
        var B = new Uint8Array(this.data.buffer, this.data.byteOffset, this.data.byteLength),
            G = new Uint8Array(this.length() + Q);
        return G.set(B), this.data = new DataView(G.buffer), this
    };
    r1.DataBuffer.prototype.putByte = function(A) {
        return this.accommodate(1), this.data.setUint8(this.write++, A), this
    };
    r1.DataBuffer.prototype.fillWithByte = function(A, Q) {
        this.accommodate(Q);
        for (var B = 0; B < Q; ++B) this.data.setUint8(A);
        return this
    };
    r1.DataBuffer.prototype.putBytes = function(A, Q) {
        if (r1.isArrayBufferView(A)) {
            var B = new Uint8Array(A.buffer, A.byteOffset, A.byteLength),
                G = B.byteLength - B.byteOffset;
            this.accommodate(G);
            var Z = new Uint8Array(this.data.buffer, this.write);
            return Z.set(B), this.write += G, this
        }
        if (r1.isArrayBuffer(A)) {
            var B = new Uint8Array(A);
            this.accommodate(B.byteLength);
            var Z = new Uint8Array(this.data.buffer);
            return Z.set(B, this.write), this.write += B.byteLength, this
        }
        if (A instanceof r1.DataBuffer || typeof A === "object" && typeof A.read === "number" && typeof A.write === "number" && r1.isArrayBufferView(A.data)) {
            var B = new Uint8Array(A.data.byteLength, A.read, A.length());
            this.accommodate(B.byteLength);
            var Z = new Uint8Array(A.data.byteLength, this.write);
            return Z.set(B), this.write += B.byteLength, this
        }
        if (A instanceof r1.ByteStringBuffer) A = A.data, Q = "binary";
        if (Q = Q || "binary", typeof A === "string") {
            var Y;
            if (Q === "hex") return this.accommodate(Math.ceil(A.length / 2)), Y = new Uint8Array(this.data.buffer, this.write), this.write += r1.binary.hex.decode(A, Y, this.write), this;
            if (Q === "base64") return this.accommodate(Math.ceil(A.length / 4) * 3), Y = new Uint8Array(this.data.buffer, this.write), this.write += r1.binary.base64.decode(A, Y, this.write), this;
            if (Q === "utf8") A = r1.encodeUtf8(A), Q = "binary";
            if (Q === "binary" || Q === "raw") return this.accommodate(A.length), Y = new Uint8Array(this.data.buffer, this.write), this.write += r1.binary.raw.decode(Y), this;
            if (Q === "utf16") return this.accommodate(A.length * 2), Y = new Uint16Array(this.data.buffer, this.write), this.write += r1.text.utf16.encode(Y), this;
            throw Error("Invalid encoding: " + Q)
        }
        throw Error("Invalid parameter: " + A)
    };
    r1.DataBuffer.prototype.putBuffer = function(A) {
        return this.putBytes(A), A.clear(), this
    };
    r1.DataBuffer.prototype.putString = function(A) {
        return this.putBytes(A, "utf16")
    };
    r1.DataBuffer.prototype.putInt16 = function(A) {
        return this.accommodate(2), this.data.setInt16(this.write, A), this.write += 2, this
    };
    r1.DataBuffer.prototype.putInt24 = function(A) {
        return this.accommodate(3), this.data.setInt16(this.write, A >> 8 & 65535), this.data.setInt8(this.write, A >> 16 & 255), this.write += 3, this
    };
    r1.DataBuffer.prototype.putInt32 = function(A) {
        return this.accommodate(4), this.data.setInt32(this.write, A), this.write += 4, this
    };
    r1.DataBuffer.prototype.putInt16Le = function(A) {
        return this.accommodate(2), this.data.setInt16(this.write, A, !0), this.write += 2, this
    };
    r1.DataBuffer.prototype.putInt24Le = function(A) {
        return this.accommodate(3), this.data.setInt8(this.write, A >> 16 & 255), this.data.setInt16(this.write, A >> 8 & 65535, !0), this.write += 3, this
    };
    r1.DataBuffer.prototype.putInt32Le = function(A) {
        return this.accommodate(4), this.data.setInt32(this.write, A, !0), this.write += 4, this
    };
    r1.DataBuffer.prototype.putInt = function(A, Q) {
        APA(Q), this.accommodate(Q / 8);
        do Q -= 8, this.data.setInt8(this.write++, A >> Q & 255); while (Q > 0);
        return this
    };
    r1.DataBuffer.prototype.putSignedInt = function(A, Q) {
        if (APA(Q), this.accommodate(Q / 8), A < 0) A += 2 << Q - 1;
        return this.putInt(A, Q)
    };
    r1.DataBuffer.prototype.getByte = function() {
        return this.data.getInt8(this.read++)
    };
    r1.DataBuffer.prototype.getInt16 = function() {
        var A = this.data.getInt16(this.read);
        return this.read += 2, A
    };
    r1.DataBuffer.prototype.getInt24 = function() {
        var A = this.data.getInt16(this.read) << 8 ^ this.data.getInt8(this.read + 2);
        return this.read += 3, A
    };
    r1.DataBuffer.prototype.getInt32 = function() {
        var A = this.data.getInt32(this.read);
        return this.read += 4, A
    };
    r1.DataBuffer.prototype.getInt16Le = function() {
        var A = this.data.getInt16(this.read, !0);
        return this.read += 2, A
    };
    r1.DataBuffer.prototype.getInt24Le = function() {
        var A = this.data.getInt8(this.read) ^ this.data.getInt16(this.read + 1, !0) << 8;
        return this.read += 3, A
    };
    r1.DataBuffer.prototype.getInt32Le = function() {
        var A = this.data.getInt32(this.read, !0);
        return this.read += 4, A
    };
    r1.DataBuffer.prototype.getInt = function(A) {
        APA(A);
        var Q = 0;
        do Q = (Q << 8) + this.data.getInt8(this.read++), A -= 8; while (A > 0);
        return Q
    };
    r1.DataBuffer.prototype.getSignedInt = function(A) {
        var Q = this.getInt(A),
            B = 2 << A - 2;
        if (Q >= B) Q -= B << 1;
        return Q
    };
    r1.DataBuffer.prototype.getBytes = function(A) {
        var Q;
        if (A) A = Math.min(this.length(), A), Q = this.data.slice(this.read, this.read + A), this.read += A;
        else if (A === 0) Q = "";
        else Q = this.read === 0 ? this.data : this.data.slice(this.read), this.clear();
        return Q
    };
    r1.DataBuffer.prototype.bytes = function(A) {
        return typeof A > "u" ? this.data.slice(this.read) : this.data.slice(this.read, this.read + A)
    };
    r1.DataBuffer.prototype.at = function(A) {
        return this.data.getUint8(this.read + A)
    };
    r1.DataBuffer.prototype.setAt = function(A, Q) {
        return this.data.setUint8(A, Q), this
    };
    r1.DataBuffer.prototype.last = function() {
        return this.data.getUint8(this.write - 1)
    };
    r1.DataBuffer.prototype.copy = function() {
        return new r1.DataBuffer(this)
    };
    r1.DataBuffer.prototype.compact = function() {
        if (this.read > 0) {
            var A = new Uint8Array(this.data.buffer, this.read),
                Q = new Uint8Array(A.byteLength);
            Q.set(A), this.data = new DataView(Q), this.write -= this.read, this.read = 0
        }
        return this
    };
    r1.DataBuffer.prototype.clear = function() {
        return this.data = new DataView(new ArrayBuffer(0)), this.read = this.write = 0, this
    };
    r1.DataBuffer.prototype.truncate = function(A) {
        return this.write = Math.max(0, this.length() - A), this.read = Math.min(this.read, this.write), this
    };
    r1.DataBuffer.prototype.toHex = function() {
        var A = "";
        for (var Q = this.read; Q < this.data.byteLength; ++Q) {
            var B = this.data.getUint8(Q);
            if (B < 16) A += "0";
            A += B.toString(16)
        }
        return A
    };
    r1.DataBuffer.prototype.toString = function(A) {
        var Q = new Uint8Array(this.data, this.read, this.length());
        if (A = A || "utf8", A === "binary" || A === "raw") return r1.binary.raw.encode(Q);
        if (A === "hex") return r1.binary.hex.encode(Q);
        if (A === "base64") return r1.binary.base64.encode(Q);
        if (A === "utf8") return r1.text.utf8.decode(Q);
        if (A === "utf16") return r1.text.utf16.decode(Q);
        throw Error("Invalid encoding: " + A)
    };
    r1.createBuffer = function(A, Q) {
        if (Q = Q || "raw", A !== void 0 && Q === "utf8") A = r1.encodeUtf8(A);
        return new r1.ByteBuffer(A)
    };
    r1.fillString = function(A, Q) {
        var B = "";
        while (Q > 0) {
            if (Q & 1) B += A;
            if (Q >>>= 1, Q > 0) A += A
        }
        return B
    };
    r1.xorBytes = function(A, Q, B) {
        var G = "",
            Z = "",
            Y = "",
            J = 0,
            X = 0;
        for (; B > 0; --B, ++J) {
            if (Z = A.charCodeAt(J) ^ Q.charCodeAt(J), X >= 10) G += Y, Y = "", X = 0;
            Y += String.fromCharCode(Z), ++X
        }
        return G += Y, G
    };
    r1.hexToBytes = function(A) {
        var Q = "",
            B = 0;
        if (A.length & !0) B = 1, Q += String.fromCharCode(parseInt(A[0], 16));
        for (; B < A.length; B += 2) Q += String.fromCharCode(parseInt(A.substr(B, 2), 16));
        return Q
    };
    r1.bytesToHex = function(A) {
        return r1.createBuffer(A).toHex()
    };
    r1.int32ToBytes = function(A) {
        return String.fromCharCode(A >> 24 & 255) + String.fromCharCode(A >> 16 & 255) + String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A & 255)
    };
    var ra = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
        sa = [62, -1, -1, -1, 63, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, -1, -1, -1, 64, -1, -1, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, -1, -1, -1, -1, -1, -1, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51],
        C92 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
    r1.encode64 = function(A, Q) {
        var B = "",
            G = "",
            Z, Y, J, X = 0;
        while (X < A.length) {
            if (Z = A.charCodeAt(X++), Y = A.charCodeAt(X++), J = A.charCodeAt(X++), B += ra.charAt(Z >> 2), B += ra.charAt((Z & 3) << 4 | Y >> 4), isNaN(Y)) B += "==";
            else B += ra.charAt((Y & 15) << 2 | J >> 6), B += isNaN(J) ? "=" : ra.charAt(J & 63);
            if (Q && B.length > Q) G += B.substr(0, Q) + `\r
`, B = B.substr(Q)
        }
        return G += B, G
    };
    r1.decode64 = function(A) {
        A = A.replace(/[^A-Za-z0-9\+\/\=]/g, "");
        var Q = "",
            B, G, Z, Y, J = 0;
        while (J < A.length)
            if (B = sa[A.charCodeAt(J++) - 43], G = sa[A.charCodeAt(J++) - 43], Z = sa[A.charCodeAt(J++) - 43], Y = sa[A.charCodeAt(J++) - 43], Q += String.fromCharCode(B << 2 | G >> 4), Z !== 64) {
                if (Q += String.fromCharCode((G & 15) << 4 | Z >> 2), Y !== 64) Q += String.fromCharCode((Z & 3) << 6 | Y)
            } return Q
    };
    r1.encodeUtf8 = function(A) {
        return unescape(encodeURIComponent(A))
    };
    r1.decodeUtf8 = function(A) {
        return decodeURIComponent(escape(A))
    };
    r1.binary = {
        raw: {},
        hex: {},
        base64: {},
        base58: {},
        baseN: {
            encode: z92.encode,
            decode: z92.decode
        }
    };
    r1.binary.raw.encode = function(A) {
        return String.fromCharCode.apply(null, A)
    };
    r1.binary.raw.decode = function(A, Q, B) {
        var G = Q;
        if (!G) G = new Uint8Array(A.length);
        B = B || 0;
        var Z = B;
        for (var Y = 0; Y < A.length; ++Y) G[Z++] = A.charCodeAt(Y);
        return Q ? Z - B : G
    };
    r1.binary.hex.encode = r1.bytesToHex;
    r1.binary.hex.decode = function(A, Q, B) {
        var G = Q;
        if (!G) G = new Uint8Array(Math.ceil(A.length / 2));
        B = B || 0;
        var Z = 0,
            Y = B;
        if (A.length & 1) Z = 1, G[Y++] = parseInt(A[0], 16);
        for (; Z < A.length; Z += 2) G[Y++] = parseInt(A.substr(Z, 2), 16);
        return Q ? Y - B : G
    };
    r1.binary.base64.encode = function(A, Q) {
        var B = "",
            G = "",
            Z, Y, J, X = 0;
        while (X < A.byteLength) {
            if (Z = A[X++], Y = A[X++], J = A[X++], B += ra.charAt(Z >> 2), B += ra.charAt((Z & 3) << 4 | Y >> 4), isNaN(Y)) B += "==";
            else B += ra.charAt((Y & 15) << 2 | J >> 6), B += isNaN(J) ? "=" : ra.charAt(J & 63);
            if (Q && B.length > Q) G += B.substr(0, Q) + `\r
`, B = B.substr(Q)
        }
        return G += B, G
    };
    r1.binary.base64.decode = function(A, Q, B) {
        var G = Q;
        if (!G) G = new Uint8Array(Math.ceil(A.length / 4) * 3);
        A = A.replace(/[^A-Za-z0-9\+\/\=]/g, ""), B = B || 0;
        var Z, Y, J, X, I = 0,
            W = B;
        while (I < A.length)
            if (Z = sa[A.charCodeAt(I++) - 43], Y = sa[A.charCodeAt(I++) - 43], J = sa[A.charCodeAt(I++) - 43], X = sa[A.charCodeAt(I++) - 43], G[W++] = Z << 2 | Y >> 4, J !== 64) {
                if (G[W++] = (Y & 15) << 4 | J >> 2, X !== 64) G[W++] = (J & 3) << 6 | X
            } return Q ? W - B : G.subarray(0, W)
    };
    r1.binary.base58.encode = function(A, Q) {
        return r1.binary.baseN.encode(A, C92, Q)
    };
    r1.binary.base58.decode = function(A, Q) {
        return r1.binary.baseN.decode(A, C92, Q)
    };
    r1.text = {
        utf8: {},
        utf16: {}
    };
    r1.text.utf8.encode = function(A, Q, B) {
        A = r1.encodeUtf8(A);
        var G = Q;
        if (!G) G = new Uint8Array(A.length);
        B = B || 0;
        var Z = B;
        for (var Y = 0; Y < A.length; ++Y) G[Z++] = A.charCodeAt(Y);
        return Q ? Z - B : G
    };
    r1.text.utf8.decode = function(A) {
        return r1.decodeUtf8(String.fromCharCode.apply(null, A))
    };
    r1.text.utf16.encode = function(A, Q, B) {
        var G = Q;
        if (!G) G = new Uint8Array(A.length * 2);
        var Z = new Uint16Array(G.buffer);
        B = B || 0;
        var Y = B,
            J = B;
        for (var X = 0; X < A.length; ++X) Z[J++] = A.charCodeAt(X), Y += 2;
        return Q ? Y - B : G
    };
    r1.text.utf16.decode = function(A) {
        return String.fromCharCode.apply(null, new Uint16Array(A.buffer))
    };
    r1.deflate = function(A, Q, B) {
        if (Q = r1.decode64(A.deflate(r1.encode64(Q)).rval), B) {
            var G = 2,
                Z = Q.charCodeAt(1);
            if (Z & 32) G = 6;
            Q = Q.substring(G, Q.length - 4)
        }
        return Q
    };
    r1.inflate = function(A, Q, B) {
        var G = A.inflate(r1.encode64(Q)).rval;
        return G === null ? null : r1.decode64(G)
    };
    var b70 = function(A, Q, B) {
            if (!A) throw Error("WebStorage not available.");
            var G;
            if (B === null) G = A.removeItem(Q);
            else B = r1.encode64(JSON.stringify(B)), G = A.setItem(Q, B);
            if (typeof G < "u" && G.rval !== !0) {
                var Z = Error(G.error.message);
                throw Z.id = G.error.id, Z.name = G.error.name, Z
            }
        },
        f70 = function(A, Q) {
            if (!A) throw Error("WebStorage not available.");
            var B = A.getItem(Q);
            if (A.init)
                if (B.rval === null) {
                    if (B.error) {
                        var G = Error(B.error.message);
                        throw G.id = B.error.id, G.name = B.error.name, G
                    }
                    B = null
                } else B = B.rval;
            if (B !== null) B = JSON.parse(r1.decode64(B));
            return B
        },
        JB5 = function(A, Q, B, G) {
            var Z = f70(A, Q);
            if (Z === null) Z = {};
            Z[B] = G, b70(A, Q, Z)
        },
        XB5 = function(A, Q, B) {
            var G = f70(A, Q);
            if (G !== null) G = B in G ? G[B] : null;
            return G
        },
        IB5 = function(A, Q, B) {
            var G = f70(A, Q);
            if (G !== null && B in G) {
                delete G[B];
                var Z = !0;
                for (var Y in G) {
                    Z = !1;
                    break
                }
                if (Z) G = null;
                b70(A, Q, G)
            }
        },
        WB5 = function(A, Q) {
            b70(A, Q, null)
        },
        s31 = function(A, Q, B) {
            var G = null;
            if (typeof B > "u") B = ["web", "flash"];
            var Z, Y = !1,
                J = null;
            for (var X in B) {
                Z = B[X];
                try {
                    if (Z === "flash" || Z === "both") {
                        if (Q[0] === null) throw Error("Flash local storage not available.");
                        G = A.apply(this, Q), Y = Z === "flash"
                    }
                    if (Z === "web" || Z === "both") Q[0] = localStorage, G = A.apply(this, Q), Y = !0
                } catch (I) {
                    J = I
                }
                if (Y) break
            }
            if (!Y) throw J;
            return G
        };
    r1.setItem = function(A, Q, B, G, Z) {
        s31(JB5, arguments, Z)
    };
    r1.getItem = function(A, Q, B, G) {
        return s31(XB5, arguments, G)
    };
    r1.removeItem = function(A, Q, B, G) {
        s31(IB5, arguments, G)
    };
    r1.clearItems = function(A, Q, B) {
        s31(WB5, arguments, B)
    };
    r1.isEmpty = function(A) {
        for (var Q in A)
            if (A.hasOwnProperty(Q)) return !1;
        return !0
    };
    r1.format = function(A) {
        var Q = /%./g,
            B, G, Z = 0,
            Y = [],
            J = 0;
        while (B = Q.exec(A)) {
            if (G = A.substring(J, Q.lastIndex - 2), G.length > 0) Y.push(G);
            J = Q.lastIndex;
            var X = B[0][1];
            switch (X) {
                case "s":
                case "o":
                    if (Z < arguments.length) Y.push(arguments[Z++ + 1]);
                    else Y.push("<?>");
                    break;
                case "%":
                    Y.push("%");
                    break;
                default:
                    Y.push("<%" + X + "?>")
            }
        }
        return Y.push(A.substring(J)), Y.join("")
    };
    r1.formatNumber = function(A, Q, B, G) {
        var Z = A,
            Y = isNaN(Q = Math.abs(Q)) ? 2 : Q,
            J = B === void 0 ? "," : B,
            X = G === void 0 ? "." : G,
            I = Z < 0 ? "-" : "",
            W = parseInt(Z = Math.abs(+Z || 0).toFixed(Y), 10) + "",
            K = W.length > 3 ? W.length % 3 : 0;
        return I + (K ? W.substr(0, K) + X : "") + W.substr(K).replace(/(\d{3})(?=\d)/g, "$1" + X) + (Y ? J + Math.abs(Z - W).toFixed(Y).slice(2) : "")
    };
    r1.formatSize = function(A) {
        if (A >= 1073741824) A = r1.formatNumber(A / 1073741824, 2, ".", "") + " GiB";
        else if (A >= 1048576) A = r1.formatNumber(A / 1048576, 2, ".", "") + " MiB";
        else if (A >= 1024) A = r1.formatNumber(A / 1024, 0) + " KiB";
        else A = r1.formatNumber(A, 0) + " bytes";
        return A
    };
    r1.bytesFromIP = function(A) {
        if (A.indexOf(".") !== -1) return r1.bytesFromIPv4(A);
        if (A.indexOf(":") !== -1) return r1.bytesFromIPv6(A);
        return null
    };
    r1.bytesFromIPv4 = function(A) {
        if (A = A.split("."), A.length !== 4) return null;
        var Q = r1.createBuffer();
        for (var B = 0; B < A.length; ++B) {
            var G = parseInt(A[B], 10);
            if (isNaN(G)) return null;
            Q.putByte(G)
        }
        return Q.getBytes()
    };
    r1.bytesFromIPv6 = function(A) {
        var Q = 0;
        A = A.split(":").filter(function(J) {
            if (J.length === 0) ++Q;
            return !0
        });
        var B = (8 - A.length + Q) * 2,
            G = r1.createBuffer();
        for (var Z = 0; Z < 8; ++Z) {
            if (!A[Z] || A[Z].length === 0) {
                G.fillWithByte(0, B), B = 0;
                continue
            }
            var Y = r1.hexToBytes(A[Z]);
            if (Y.length < 2) G.putByte(0);
            G.putBytes(Y)
        }
        return G.getBytes()
    };
    r1.bytesToIP = function(A) {
        if (A.length === 4) return r1.bytesToIPv4(A);
        if (A.length === 16) return r1.bytesToIPv6(A);
        return null
    };
    r1.bytesToIPv4 = function(A) {
        if (A.length !== 4) return null;
        var Q = [];
        for (var B = 0; B < A.length; ++B) Q.push(A.charCodeAt(B));
        return Q.join(".")
    };
    r1.bytesToIPv6 = function(A) {
        if (A.length !== 16) return null;
        var Q = [],
            B = [],
            G = 0;
        for (var Z = 0; Z < A.length; Z += 2) {
            var Y = r1.bytesToHex(A[Z] + A[Z + 1]);
            while (Y[0] === "0" && Y !== "0") Y = Y.substr(1);
            if (Y === "0") {
                var J = B[B.length - 1],
                    X = Q.length;
                if (!J || X !== J.end + 1) B.push({
                    start: X,
                    end: X
                });
                else if (J.end = X, J.end - J.start > B[G].end - B[G].start) G = B.length - 1
            }
            Q.push(Y)
        }
        if (B.length > 0) {
            var I = B[G];
            if (I.end - I.start > 0) {
                if (Q.splice(I.start, I.end - I.start + 1, ""), I.start === 0) Q.unshift("");
                if (I.end === 7) Q.push("")
            }
        }
        return Q.join(":")
    };
    r1.estimateCores = function(A, Q) {
        if (typeof A === "function") Q = A, A = {};
        if (A = A || {}, "cores" in r1 && !A.update) return Q(null, r1.cores);
        if (typeof navigator < "u" && "hardwareConcurrency" in navigator && navigator.hardwareConcurrency > 0) return r1.cores = navigator.hardwareConcurrency, Q(null, r1.cores);
        if (typeof Worker > "u") return r1.cores = 1, Q(null, r1.cores);
        if (typeof Blob > "u") return r1.cores = 2, Q(null, r1.cores);
        var B = URL.createObjectURL(new Blob(["(", function() {
            self.addEventListener("message", function(J) {
                var X = Date.now(),
                    I = X + 4;
                while (Date.now() < I);
                self.postMessage({
                    st: X,
                    et: I
                })
            })
        }.toString(), ")()"], {
            type: "application/javascript"
        }));
        G([], 5, 16);

        function G(J, X, I) {
            if (X === 0) {
                var W = Math.floor(J.reduce(function(K, V) {
                    return K + V
                }, 0) / J.length);
                return r1.cores = Math.max(1, W), URL.revokeObjectURL(B), Q(null, r1.cores)
            }
            Z(I, function(K, V) {
                J.push(Y(I, V)), G(J, X - 1, I)
            })
        }

        function Z(J, X) {
            var I = [],
                W = [];
            for (var K = 0; K < J; ++K) {
                var V = new Worker(B);
                V.addEventListener("message", function(H) {
                    if (W.push(H.data), W.length === J) {
                        for (var D = 0; D < J; ++D) I[D].terminate();
                        X(null, W)
                    }
                }), I.push(V)
            }
            for (var K = 0; K < J; ++K) I[K].postMessage(K)
        }

        function Y(J, X) {
            var I = [];
            for (var W = 0; W < J; ++W) {
                var K = X[W],
                    V = I[W] = [];
                for (var H = 0; H < J; ++H) {
                    if (W === H) continue;
                    var D = X[H];
                    if (K.st > D.st && K.st < D.et || D.st > K.st && D.st < K.et) V.push(H)
                }
            }
            return I.reduce(function(F, E) {
                return Math.max(F, E.length)
            }, 0)
        }
    }
});
