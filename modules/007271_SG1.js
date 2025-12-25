var SG1 = U((_EZ, tK2) => {
    tK2.exports = q7;
    var sR = dk(),
        XX0, PG1 = sR.LongBits,
        oK2 = sR.base64,
        rK2 = sR.utf8;

    function xSA(A, Q, B) {
        this.fn = A, this.len = Q, this.next = void 0, this.val = B
    }

    function WX0() {}

    function _H5(A) {
        this.head = A.head, this.tail = A.tail, this.len = A.len, this.next = A.states
    }

    function q7() {
        this.len = 0, this.head = new xSA(WX0, 0, 0), this.tail = this.head, this.states = null
    }
    var sK2 = function() {
        return sR.Buffer ? function() {
            return (q7.create = function() {
                return new XX0
            })()
        } : function() {
            return new q7
        }
    };
    q7.create = sK2();
    q7.alloc = function(Q) {
        return new sR.Array(Q)
    };
    if (sR.Array !== Array) q7.alloc = sR.pool(q7.alloc, sR.Array.prototype.subarray);
    q7.prototype._push = function(Q, B, G) {
        return this.tail = this.tail.next = new xSA(Q, B, G), this.len += B, this
    };

    function KX0(A, Q, B) {
        Q[B] = A & 255
    }

    function jH5(A, Q, B) {
        while (A > 127) Q[B++] = A & 127 | 128, A >>>= 7;
        Q[B] = A
    }

    function VX0(A, Q) {
        this.len = A, this.next = void 0, this.val = Q
    }
    VX0.prototype = Object.create(xSA.prototype);
    VX0.prototype.fn = jH5;
    q7.prototype.uint32 = function(Q) {
        return this.len += (this.tail = this.tail.next = new VX0((Q = Q >>> 0) < 128 ? 1 : Q < 16384 ? 2 : Q < 2097152 ? 3 : Q < 268435456 ? 4 : 5, Q)).len, this
    };
    q7.prototype.int32 = function(Q) {
        return Q < 0 ? this._push(HX0, 10, PG1.fromNumber(Q)) : this.uint32(Q)
    };
    q7.prototype.sint32 = function(Q) {
        return this.uint32((Q << 1 ^ Q >> 31) >>> 0)
    };

    function HX0(A, Q, B) {
        while (A.hi) Q[B++] = A.lo & 127 | 128, A.lo = (A.lo >>> 7 | A.hi << 25) >>> 0, A.hi >>>= 7;
        while (A.lo > 127) Q[B++] = A.lo & 127 | 128, A.lo = A.lo >>> 7;
        Q[B++] = A.lo
    }
    q7.prototype.uint64 = function(Q) {
        var B = PG1.from(Q);
        return this._push(HX0, B.length(), B)
    };
    q7.prototype.int64 = q7.prototype.uint64;
    q7.prototype.sint64 = function(Q) {
        var B = PG1.from(Q).zzEncode();
        return this._push(HX0, B.length(), B)
    };
    q7.prototype.bool = function(Q) {
        return this._push(KX0, 1, Q ? 1 : 0)
    };

    function IX0(A, Q, B) {
        Q[B] = A & 255, Q[B + 1] = A >>> 8 & 255, Q[B + 2] = A >>> 16 & 255, Q[B + 3] = A >>> 24
    }
    q7.prototype.fixed32 = function(Q) {
        return this._push(IX0, 4, Q >>> 0)
    };
    q7.prototype.sfixed32 = q7.prototype.fixed32;
    q7.prototype.fixed64 = function(Q) {
        var B = PG1.from(Q);
        return this._push(IX0, 4, B.lo)._push(IX0, 4, B.hi)
    };
    q7.prototype.sfixed64 = q7.prototype.fixed64;
    q7.prototype.float = function(Q) {
        return this._push(sR.float.writeFloatLE, 4, Q)
    };
    q7.prototype.double = function(Q) {
        return this._push(sR.float.writeDoubleLE, 8, Q)
    };
    var TH5 = sR.Array.prototype.set ? function(Q, B, G) {
        B.set(Q, G)
    } : function(Q, B, G) {
        for (var Z = 0; Z < Q.length; ++Z) B[G + Z] = Q[Z]
    };
    q7.prototype.bytes = function(Q) {
        var B = Q.length >>> 0;
        if (!B) return this._push(KX0, 1, 0);
        if (sR.isString(Q)) {
            var G = q7.alloc(B = oK2.length(Q));
            oK2.decode(Q, G, 0), Q = G
        }
        return this.uint32(B)._push(TH5, B, Q)
    };
    q7.prototype.string = function(Q) {
        var B = rK2.length(Q);
        return B ? this.uint32(B)._push(rK2.write, B, Q) : this._push(KX0, 1, 0)
    };
    q7.prototype.fork = function() {
        return this.states = new _H5(this), this.head = this.tail = new xSA(WX0, 0, 0), this.len = 0, this
    };
    q7.prototype.reset = function() {
        if (this.states) this.head = this.states.head, this.tail = this.states.tail, this.len = this.states.len, this.states = this.states.next;
        else this.head = this.tail = new xSA(WX0, 0, 0), this.len = 0;
        return this
    };
    q7.prototype.ldelim = function() {
        var Q = this.head,
            B = this.tail,
            G = this.len;
        if (this.reset().uint32(G), G) this.tail.next = Q.next, this.tail = B, this.len += G;
        return this
    };
    q7.prototype.finish = function() {
        var Q = this.head.next,
            B = this.constructor.alloc(this.len),
            G = 0;
        while (Q) Q.fn(Q.val, B, G), G += Q.len, Q = Q.next;
        return B
    };
    q7._configure = function(A) {
        XX0 = A, q7.create = sK2(), XX0._configure()
    }
});
