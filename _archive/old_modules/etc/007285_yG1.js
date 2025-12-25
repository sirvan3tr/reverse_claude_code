var yG1 = U((TEZ, JV2) => {
    JV2.exports = wW;
    var gP = dk(),
        FX0, ZV2 = gP.LongBits,
        SH5 = gP.utf8;

    function uP(A, Q) {
        return RangeError("index out of range: " + A.pos + " + " + (Q || 1) + " > " + A.len)
    }

    function wW(A) {
        this.buf = A, this.pos = 0, this.len = A.length
    }
    var BV2 = typeof Uint8Array < "u" ? function(Q) {
            if (Q instanceof Uint8Array || Array.isArray(Q)) return new wW(Q);
            throw Error("illegal buffer")
        } : function(Q) {
            if (Array.isArray(Q)) return new wW(Q);
            throw Error("illegal buffer")
        },
        YV2 = function() {
            return gP.Buffer ? function(B) {
                return (wW.create = function(Z) {
                    return gP.Buffer.isBuffer(Z) ? new FX0(Z) : BV2(Z)
                })(B)
            } : BV2
        };
    wW.create = YV2();
    wW.prototype._slice = gP.Array.prototype.subarray || gP.Array.prototype.slice;
    wW.prototype.uint32 = function() {
        var Q = 4294967295;
        return function() {
            if (Q = (this.buf[this.pos] & 127) >>> 0, this.buf[this.pos++] < 128) return Q;
            if (Q = (Q | (this.buf[this.pos] & 127) << 7) >>> 0, this.buf[this.pos++] < 128) return Q;
            if (Q = (Q | (this.buf[this.pos] & 127) << 14) >>> 0, this.buf[this.pos++] < 128) return Q;
            if (Q = (Q | (this.buf[this.pos] & 127) << 21) >>> 0, this.buf[this.pos++] < 128) return Q;
            if (Q = (Q | (this.buf[this.pos] & 15) << 28) >>> 0, this.buf[this.pos++] < 128) return Q;
            if ((this.pos += 5) > this.len) throw this.pos = this.len, uP(this, 10);
            return Q
        }
    }();
    wW.prototype.int32 = function() {
        return this.uint32() | 0
    };
    wW.prototype.sint32 = function() {
        var Q = this.uint32();
        return Q >>> 1 ^ -(Q & 1) | 0
    };

    function DX0() {
        var A = new ZV2(0, 0),
            Q = 0;
        if (this.len - this.pos > 4) {
            for (; Q < 4; ++Q)
                if (A.lo = (A.lo | (this.buf[this.pos] & 127) << Q * 7) >>> 0, this.buf[this.pos++] < 128) return A;
            if (A.lo = (A.lo | (this.buf[this.pos] & 127) << 28) >>> 0, A.hi = (A.hi | (this.buf[this.pos] & 127) >> 4) >>> 0, this.buf[this.pos++] < 128) return A;
            Q = 0
        } else {
            for (; Q < 3; ++Q) {
                if (this.pos >= this.len) throw uP(this);
                if (A.lo = (A.lo | (this.buf[this.pos] & 127) << Q * 7) >>> 0, this.buf[this.pos++] < 128) return A
            }
            return A.lo = (A.lo | (this.buf[this.pos++] & 127) << Q * 7) >>> 0, A
        }
        if (this.len - this.pos > 4) {
            for (; Q < 5; ++Q)
                if (A.hi = (A.hi | (this.buf[this.pos] & 127) << Q * 7 + 3) >>> 0, this.buf[this.pos++] < 128) return A
        } else
            for (; Q < 5; ++Q) {
                if (this.pos >= this.len) throw uP(this);
                if (A.hi = (A.hi | (this.buf[this.pos] & 127) << Q * 7 + 3) >>> 0, this.buf[this.pos++] < 128) return A
            }
        throw Error("invalid varint encoding")
    }
    wW.prototype.bool = function() {
        return this.uint32() !== 0
    };

    function xG1(A, Q) {
        return (A[Q - 4] | A[Q - 3] << 8 | A[Q - 2] << 16 | A[Q - 1] << 24) >>> 0
    }
    wW.prototype.fixed32 = function() {
        if (this.pos + 4 > this.len) throw uP(this, 4);
        return xG1(this.buf, this.pos += 4)
    };
    wW.prototype.sfixed32 = function() {
        if (this.pos + 4 > this.len) throw uP(this, 4);
        return xG1(this.buf, this.pos += 4) | 0
    };

    function GV2() {
        if (this.pos + 8 > this.len) throw uP(this, 8);
        return new ZV2(xG1(this.buf, this.pos += 4), xG1(this.buf, this.pos += 4))
    }
    wW.prototype.float = function() {
        if (this.pos + 4 > this.len) throw uP(this, 4);
        var Q = gP.float.readFloatLE(this.buf, this.pos);
        return this.pos += 4, Q
    };
    wW.prototype.double = function() {
        if (this.pos + 8 > this.len) throw uP(this, 4);
        var Q = gP.float.readDoubleLE(this.buf, this.pos);
        return this.pos += 8, Q
    };
    wW.prototype.bytes = function() {
        var Q = this.uint32(),
            B = this.pos,
            G = this.pos + Q;
        if (G > this.len) throw uP(this, Q);
        if (this.pos += Q, Array.isArray(this.buf)) return this.buf.slice(B, G);
        if (B === G) {
            var Z = gP.Buffer;
            return Z ? Z.alloc(0) : new this.buf.constructor(0)
        }
        return this._slice.call(this.buf, B, G)
    };
    wW.prototype.string = function() {
        var Q = this.bytes();
        return SH5.read(Q, 0, Q.length)
    };
    wW.prototype.skip = function(Q) {
        if (typeof Q === "number") {
            if (this.pos + Q > this.len) throw uP(this, Q);
            this.pos += Q
        } else
            do
                if (this.pos >= this.len) throw uP(this); while (this.buf[this.pos++] & 128);
        return this
    };
    wW.prototype.skipType = function(A) {
        switch (A) {
            case 0:
                this.skip();
                break;
            case 1:
                this.skip(8);
                break;
            case 2:
                this.skip(this.uint32());
                break;
            case 3:
                while ((A = this.uint32() & 7) !== 4) this.skipType(A);
                break;
            case 5:
                this.skip(4);
                break;
            default:
                throw Error("invalid wire type " + A + " at offset " + this.pos)
        }
        return this
    };
    wW._configure = function(A) {
        FX0 = A, wW.create = YV2(), FX0._configure();
        var Q = gP.Long ? "toLong" : "toNumber";
        gP.merge(wW.prototype, {
            int64: function() {
                return DX0.call(this)[Q](!1)
            },
            uint64: function() {
                return DX0.call(this)[Q](!0)
            },
            sint64: function() {
                return DX0.call(this).zzDecode()[Q](!1)
            },
            fixed64: function() {
                return GV2.call(this)[Q](!0)
            },
            sfixed64: function() {
                return GV2.call(this)[Q](!1)
            }
        })
    }
});
