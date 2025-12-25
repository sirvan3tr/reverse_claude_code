var iK2 = U((MEZ, lK2) => {
    lK2.exports = YD;
    var SSA = dk();

    function YD(A, Q) {
        this.lo = A >>> 0, this.hi = Q >>> 0
    }
    var A9A = YD.zero = new YD(0, 0);
    A9A.toNumber = function() {
        return 0
    };
    A9A.zzEncode = A9A.zzDecode = function() {
        return this
    };
    A9A.length = function() {
        return 1
    };
    var RH5 = YD.zeroHash = "\x00\x00\x00\x00\x00\x00\x00\x00";
    YD.fromNumber = function(Q) {
        if (Q === 0) return A9A;
        var B = Q < 0;
        if (B) Q = -Q;
        var G = Q >>> 0,
            Z = (Q - G) / 4294967296 >>> 0;
        if (B) {
            if (Z = ~Z >>> 0, G = ~G >>> 0, ++G > 4294967295) {
                if (G = 0, ++Z > 4294967295) Z = 0
            }
        }
        return new YD(G, Z)
    };
    YD.from = function(Q) {
        if (typeof Q === "number") return YD.fromNumber(Q);
        if (SSA.isString(Q))
            if (SSA.Long) Q = SSA.Long.fromString(Q);
            else return YD.fromNumber(parseInt(Q, 10));
        return Q.low || Q.high ? new YD(Q.low >>> 0, Q.high >>> 0) : A9A
    };
    YD.prototype.toNumber = function(Q) {
        if (!Q && this.hi >>> 31) {
            var B = ~this.lo + 1 >>> 0,
                G = ~this.hi >>> 0;
            if (!B) G = G + 1 >>> 0;
            return -(B + G * 4294967296)
        }
        return this.lo + this.hi * 4294967296
    };
    YD.prototype.toLong = function(Q) {
        return SSA.Long ? new SSA.Long(this.lo | 0, this.hi | 0, Boolean(Q)) : {
            low: this.lo | 0,
            high: this.hi | 0,
            unsigned: Boolean(Q)
        }
    };
    var go = String.prototype.charCodeAt;
    YD.fromHash = function(Q) {
        if (Q === RH5) return A9A;
        return new YD((go.call(Q, 0) | go.call(Q, 1) << 8 | go.call(Q, 2) << 16 | go.call(Q, 3) << 24) >>> 0, (go.call(Q, 4) | go.call(Q, 5) << 8 | go.call(Q, 6) << 16 | go.call(Q, 7) << 24) >>> 0)
    };
    YD.prototype.toHash = function() {
        return String.fromCharCode(this.lo & 255, this.lo >>> 8 & 255, this.lo >>> 16 & 255, this.lo >>> 24, this.hi & 255, this.hi >>> 8 & 255, this.hi >>> 16 & 255, this.hi >>> 24)
    };
    YD.prototype.zzEncode = function() {
        var Q = this.hi >> 31;
        return this.hi = ((this.hi << 1 | this.lo >>> 31) ^ Q) >>> 0, this.lo = (this.lo << 1 ^ Q) >>> 0, this
    };
    YD.prototype.zzDecode = function() {
        var Q = -(this.lo & 1);
        return this.lo = ((this.lo >>> 1 | this.hi << 31) ^ Q) >>> 0, this.hi = (this.hi >>> 1 ^ Q) >>> 0, this
    };
    YD.prototype.length = function() {
        var Q = this.lo,
            B = (this.lo >>> 28 | this.hi << 4) >>> 0,
            G = this.hi >>> 24;
        return G === 0 ? B === 0 ? Q < 16384 ? Q < 128 ? 1 : 2 : Q < 2097152 ? 3 : 4 : B < 16384 ? B < 128 ? 5 : 6 : B < 2097152 ? 7 : 8 : G < 128 ? 9 : 10
    }
});
