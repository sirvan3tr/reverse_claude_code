var L$B = U((q$B) => {
    Object.defineProperty(q$B, "__esModule", {
        value: !0
    });
    q$B.RawSha256 = void 0;
    var oM = ka1(),
        M83 = function() {
            function A() {
                this.state = Int32Array.from(oM.INIT), this.temp = new Int32Array(64), this.buffer = new Uint8Array(64), this.bufferLength = 0, this.bytesHashed = 0, this.finished = !1
            }
            return A.prototype.update = function(Q) {
                if (this.finished) throw Error("Attempted to update an already finished hash.");
                var B = 0,
                    G = Q.byteLength;
                if (this.bytesHashed += G, this.bytesHashed * 8 > oM.MAX_HASHABLE_LENGTH) throw Error("Cannot hash more than 2^53 - 1 bits");
                while (G > 0)
                    if (this.buffer[this.bufferLength++] = Q[B++], G--, this.bufferLength === oM.BLOCK_SIZE) this.hashBuffer(), this.bufferLength = 0
            }, A.prototype.digest = function() {
                if (!this.finished) {
                    var Q = this.bytesHashed * 8,
                        B = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength),
                        G = this.bufferLength;
                    if (B.setUint8(this.bufferLength++, 128), G % oM.BLOCK_SIZE >= oM.BLOCK_SIZE - 8) {
                        for (var Z = this.bufferLength; Z < oM.BLOCK_SIZE; Z++) B.setUint8(Z, 0);
                        this.hashBuffer(), this.bufferLength = 0
                    }
                    for (var Z = this.bufferLength; Z < oM.BLOCK_SIZE - 8; Z++) B.setUint8(Z, 0);
                    B.setUint32(oM.BLOCK_SIZE - 8, Math.floor(Q / 4294967296), !0), B.setUint32(oM.BLOCK_SIZE - 4, Q), this.hashBuffer(), this.finished = !0
                }
                var Y = new Uint8Array(oM.DIGEST_LENGTH);
                for (var Z = 0; Z < 8; Z++) Y[Z * 4] = this.state[Z] >>> 24 & 255, Y[Z * 4 + 1] = this.state[Z] >>> 16 & 255, Y[Z * 4 + 2] = this.state[Z] >>> 8 & 255, Y[Z * 4 + 3] = this.state[Z] >>> 0 & 255;
                return Y
            }, A.prototype.hashBuffer = function() {
                var Q = this,
                    B = Q.buffer,
                    G = Q.state,
                    Z = G[0],
                    Y = G[1],
                    J = G[2],
                    X = G[3],
                    I = G[4],
                    W = G[5],
                    K = G[6],
                    V = G[7];
                for (var H = 0; H < oM.BLOCK_SIZE; H++) {
                    if (H < 16) this.temp[H] = (B[H * 4] & 255) << 24 | (B[H * 4 + 1] & 255) << 16 | (B[H * 4 + 2] & 255) << 8 | B[H * 4 + 3] & 255;
                    else {
                        var D = this.temp[H - 2],
                            F = (D >>> 17 | D << 15) ^ (D >>> 19 | D << 13) ^ D >>> 10;
                        D = this.temp[H - 15];
                        var E = (D >>> 7 | D << 25) ^ (D >>> 18 | D << 14) ^ D >>> 3;
                        this.temp[H] = (F + this.temp[H - 7] | 0) + (E + this.temp[H - 16] | 0)
                    }
                    var z = (((I >>> 6 | I << 26) ^ (I >>> 11 | I << 21) ^ (I >>> 25 | I << 7)) + (I & W ^ ~I & K) | 0) + (V + (oM.KEY[H] + this.temp[H] | 0) | 0) | 0,
                        $ = ((Z >>> 2 | Z << 30) ^ (Z >>> 13 | Z << 19) ^ (Z >>> 22 | Z << 10)) + (Z & Y ^ Z & J ^ Y & J) | 0;
                    V = K, K = W, W = I, I = X + z | 0, X = J, J = Y, Y = Z, Z = z + $ | 0
                }
                G[0] += Z, G[1] += Y, G[2] += J, G[3] += X, G[4] += I, G[5] += W, G[6] += K, G[7] += V
            }, A
        }();
    q$B.RawSha256 = M83
});
