var DC2 = U((ZxA, eI0) => {
    (function(A, Q) {
        function B(G) {
            return "default" in G ? G.default : G
        }
        if (typeof define === "function" && define.amd) define([], function() {
            var G = {};
            return Q(G), B(G)
        });
        else if (typeof ZxA === "object") {
            if (Q(ZxA), typeof eI0 === "object") eI0.exports = B(ZxA)
        } else(function() {
            var G = {};
            Q(G), A.Long = B(G)
        })()
    })(typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : ZxA, function(A) {
        Object.defineProperty(A, "__esModule", {
            value: !0
        }), A.default = void 0;
        var Q = null;
        try {
            Q = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11])), {}).exports
        } catch {}

        function B(c, v, d) {
            this.low = c | 0, this.high = v | 0, this.unsigned = !!d
        }
        B.prototype.__isLong__, Object.defineProperty(B.prototype, "__isLong__", {
            value: !0
        });

        function G(c) {
            return (c && c.__isLong__) === !0
        }

        function Z(c) {
            var v = Math.clz32(c & -c);
            return c ? 31 - v : v
        }
        B.isLong = G;
        var Y = {},
            J = {};

        function X(c, v) {
            var d, e, QA;
            if (v) {
                if (c >>>= 0, QA = 0 <= c && c < 256) {
                    if (e = J[c], e) return e
                }
                if (d = W(c, 0, !0), QA) J[c] = d;
                return d
            } else {
                if (c |= 0, QA = -128 <= c && c < 128) {
                    if (e = Y[c], e) return e
                }
                if (d = W(c, c < 0 ? -1 : 0, !1), QA) Y[c] = d;
                return d
            }
        }
        B.fromInt = X;

        function I(c, v) {
            if (isNaN(c)) return v ? M : N;
            if (v) {
                if (c < 0) return M;
                if (c >= z) return S
            } else {
                if (c <= -$) return u;
                if (c + 1 >= $) return b
            }
            if (c < 0) return I(-c, v).neg();
            return W(c % E | 0, c / E | 0, v)
        }
        B.fromNumber = I;

        function W(c, v, d) {
            return new B(c, v, d)
        }
        B.fromBits = W;
        var K = Math.pow;

        function V(c, v, d) {
            if (c.length === 0) throw Error("empty string");
            if (typeof v === "number") d = v, v = !1;
            else v = !!v;
            if (c === "NaN" || c === "Infinity" || c === "+Infinity" || c === "-Infinity") return v ? M : N;
            if (d = d || 10, d < 2 || 36 < d) throw RangeError("radix");
            var e;
            if ((e = c.indexOf("-")) > 0) throw Error("interior hyphen");
            else if (e === 0) return V(c.substring(1), v, d).neg();
            var QA = I(K(d, 8)),
                TA = N;
            for (var wA = 0; wA < c.length; wA += 8) {
                var zA = Math.min(8, c.length - wA),
                    SA = parseInt(c.substring(wA, wA + zA), d);
                if (zA < 8) {
                    var _A = I(K(d, zA));
                    TA = TA.mul(_A).add(I(SA))
                } else TA = TA.mul(QA), TA = TA.add(I(SA))
            }
            return TA.unsigned = v, TA
        }
        B.fromString = V;

        function H(c, v) {
            if (typeof c === "number") return I(c, v);
            if (typeof c === "string") return V(c, v);
            return W(c.low, c.high, typeof v === "boolean" ? v : c.unsigned)
        }
        B.fromValue = H;
        var D = 65536,
            F = 16777216,
            E = D * D,
            z = E * E,
            $ = z / 2,
            L = X(F),
            N = X(0);
        B.ZERO = N;
        var M = X(0, !0);
        B.UZERO = M;
        var R = X(1);
        B.ONE = R;
        var j = X(1, !0);
        B.UONE = j;
        var P = X(-1);
        B.NEG_ONE = P;
        var b = W(-1, 2147483647, !1);
        B.MAX_VALUE = b;
        var S = W(-1, -1, !0);
        B.MAX_UNSIGNED_VALUE = S;
        var u = W(0, -2147483648, !1);
        B.MIN_VALUE = u;
        var g = B.prototype;
        if (g.toInt = function() {
                return this.unsigned ? this.low >>> 0 : this.low
            }, g.toNumber = function() {
                if (this.unsigned) return (this.high >>> 0) * E + (this.low >>> 0);
                return this.high * E + (this.low >>> 0)
            }, g.toString = function(v) {
                if (v = v || 10, v < 2 || 36 < v) throw RangeError("radix");
                if (this.isZero()) return "0";
                if (this.isNegative())
                    if (this.eq(u)) {
                        var d = I(v),
                            e = this.div(d),
                            QA = e.mul(d).sub(this);
                        return e.toString(v) + QA.toInt().toString(v)
                    } else return "-" + this.neg().toString(v);
                var TA = I(K(v, 6), this.unsigned),
                    wA = this,
                    zA = "";
                while (!0) {
                    var SA = wA.div(TA),
                        _A = wA.sub(SA.mul(TA)).toInt() >>> 0,
                        YA = _A.toString(v);
                    if (wA = SA, wA.isZero()) return YA + zA;
                    else {
                        while (YA.length < 6) YA = "0" + YA;
                        zA = "" + YA + zA
                    }
                }
            }, g.getHighBits = function() {
                return this.high
            }, g.getHighBitsUnsigned = function() {
                return this.high >>> 0
            }, g.getLowBits = function() {
                return this.low
            }, g.getLowBitsUnsigned = function() {
                return this.low >>> 0
            }, g.getNumBitsAbs = function() {
                if (this.isNegative()) return this.eq(u) ? 64 : this.neg().getNumBitsAbs();
                var v = this.high != 0 ? this.high : this.low;
                for (var d = 31; d > 0; d--)
                    if ((v & 1 << d) != 0) break;
                return this.high != 0 ? d + 33 : d + 1
            }, g.isSafeInteger = function() {
                var v = this.high >> 21;
                if (!v) return !0;
                if (this.unsigned) return !1;
                return v === -1 && !(this.low === 0 && this.high === -2097152)
            }, g.isZero = function() {
                return this.high === 0 && this.low === 0
            }, g.eqz = g.isZero, g.isNegative = function() {
                return !this.unsigned && this.high < 0
            }, g.isPositive = function() {
                return this.unsigned || this.high >= 0
            }, g.isOdd = function() {
                return (this.low & 1) === 1
            }, g.isEven = function() {
                return (this.low & 1) === 0
            }, g.equals = function(v) {
                if (!G(v)) v = H(v);
                if (this.unsigned !== v.unsigned && this.high >>> 31 === 1 && v.high >>> 31 === 1) return !1;
                return this.high === v.high && this.low === v.low
            }, g.eq = g.equals, g.notEquals = function(v) {
                return !this.eq(v)
            }, g.neq = g.notEquals, g.ne = g.notEquals, g.lessThan = function(v) {
                return this.comp(v) < 0
            }, g.lt = g.lessThan, g.lessThanOrEqual = function(v) {
                return this.comp(v) <= 0
            }, g.lte = g.lessThanOrEqual, g.le = g.lessThanOrEqual, g.greaterThan = function(v) {
                return this.comp(v) > 0
            }, g.gt = g.greaterThan, g.greaterThanOrEqual = function(v) {
                return this.comp(v) >= 0
            }, g.gte = g.greaterThanOrEqual, g.ge = g.greaterThanOrEqual, g.compare = function(v) {
                if (!G(v)) v = H(v);
                if (this.eq(v)) return 0;
                var d = this.isNegative(),
                    e = v.isNegative();
                if (d && !e) return -1;
                if (!d && e) return 1;
                if (!this.unsigned) return this.sub(v).isNegative() ? -1 : 1;
                return v.high >>> 0 > this.high >>> 0 || v.high === this.high && v.low >>> 0 > this.low >>> 0 ? -1 : 1
            }, g.comp = g.compare, g.negate = function() {
                if (!this.unsigned && this.eq(u)) return u;
                return this.not().add(R)
            }, g.neg = g.negate, g.add = function(v) {
                if (!G(v)) v = H(v);
                var d = this.high >>> 16,
                    e = this.high & 65535,
                    QA = this.low >>> 16,
                    TA = this.low & 65535,
                    wA = v.high >>> 16,
                    zA = v.high & 65535,
                    SA = v.low >>> 16,
                    _A = v.low & 65535,
                    YA = 0,
                    RA = 0,
                    EA = 0,
                    xA = 0;
                return xA += TA + _A, EA += xA >>> 16, xA &= 65535, EA += QA + SA, RA += EA >>> 16, EA &= 65535, RA += e + zA, YA += RA >>> 16, RA &= 65535, YA += d + wA, YA &= 65535, W(EA << 16 | xA, YA << 16 | RA, this.unsigned)
            }, g.subtract = function(v) {
                if (!G(v)) v = H(v);
                return this.add(v.neg())
            }, g.sub = g.subtract, g.multiply = function(v) {
                if (this.isZero()) return this;
                if (!G(v)) v = H(v);
                if (Q) {
                    var d = Q.mul(this.low, this.high, v.low, v.high);
                    return W(d, Q.get_high(), this.unsigned)
                }
                if (v.isZero()) return this.unsigned ? M : N;
                if (this.eq(u)) return v.isOdd() ? u : N;
                if (v.eq(u)) return this.isOdd() ? u : N;
                if (this.isNegative())
                    if (v.isNegative()) return this.neg().mul(v.neg());
                    else return this.neg().mul(v).neg();
                else if (v.isNegative()) return this.mul(v.neg()).neg();
                if (this.lt(L) && v.lt(L)) return I(this.toNumber() * v.toNumber(), this.unsigned);
                var e = this.high >>> 16,
                    QA = this.high & 65535,
                    TA = this.low >>> 16,
                    wA = this.low & 65535,
                    zA = v.high >>> 16,
                    SA = v.high & 65535,
                    _A = v.low >>> 16,
                    YA = v.low & 65535,
                    RA = 0,
                    EA = 0,
                    xA = 0,
                    DA = 0;
                return DA += wA * YA, xA += DA >>> 16, DA &= 65535, xA += TA * YA, EA += xA >>> 16, xA &= 65535, xA += wA * _A, EA += xA >>> 16, xA &= 65535, EA += QA * YA, RA += EA >>> 16, EA &= 65535, EA += TA * _A, RA += EA >>> 16, EA &= 65535, EA += wA * SA, RA += EA >>> 16, EA &= 65535, RA += e * YA + QA * _A + TA * SA + wA * zA, RA &= 65535, W(xA << 16 | DA, RA << 16 | EA, this.unsigned)
            }, g.mul = g.multiply, g.divide = function(v) {
                if (!G(v)) v = H(v);
                if (v.isZero()) throw Error("division by zero");
                if (Q) {
                    if (!this.unsigned && this.high === -2147483648 && v.low === -1 && v.high === -1) return this;
                    var d = (this.unsigned ? Q.div_u : Q.div_s)(this.low, this.high, v.low, v.high);
                    return W(d, Q.get_high(), this.unsigned)
                }
                if (this.isZero()) return this.unsigned ? M : N;
                var e, QA, TA;
                if (!this.unsigned) {
                    if (this.eq(u))
                        if (v.eq(R) || v.eq(P)) return u;
                        else if (v.eq(u)) return R;
                    else {
                        var wA = this.shr(1);
                        if (e = wA.div(v).shl(1), e.eq(N)) return v.isNegative() ? R : P;
                        else return QA = this.sub(v.mul(e)), TA = e.add(QA.div(v)), TA
                    } else if (v.eq(u)) return this.unsigned ? M : N;
                    if (this.isNegative()) {
                        if (v.isNegative()) return this.neg().div(v.neg());
                        return this.neg().div(v).neg()
                    } else if (v.isNegative()) return this.div(v.neg()).neg();
                    TA = N
                } else {
                    if (!v.unsigned) v = v.toUnsigned();
                    if (v.gt(this)) return M;
                    if (v.gt(this.shru(1))) return j;
                    TA = M
                }
                QA = this;
                while (QA.gte(v)) {
                    e = Math.max(1, Math.floor(QA.toNumber() / v.toNumber()));
                    var zA = Math.ceil(Math.log(e) / Math.LN2),
                        SA = zA <= 48 ? 1 : K(2, zA - 48),
                        _A = I(e),
                        YA = _A.mul(v);
                    while (YA.isNegative() || YA.gt(QA)) e -= SA, _A = I(e, this.unsigned), YA = _A.mul(v);
                    if (_A.isZero()) _A = R;
                    TA = TA.add(_A), QA = QA.sub(YA)
                }
                return TA
            }, g.div = g.divide, g.modulo = function(v) {
                if (!G(v)) v = H(v);
                if (Q) {
                    var d = (this.unsigned ? Q.rem_u : Q.rem_s)(this.low, this.high, v.low, v.high);
                    return W(d, Q.get_high(), this.unsigned)
                }
                return this.sub(this.div(v).mul(v))
            }, g.mod = g.modulo, g.rem = g.modulo, g.not = function() {
                return W(~this.low, ~this.high, this.unsigned)
            }, g.countLeadingZeros = function() {
                return this.high ? Math.clz32(this.high) : Math.clz32(this.low) + 32
            }, g.clz = g.countLeadingZeros, g.countTrailingZeros = function() {
                return this.low ? Z(this.low) : Z(this.high) + 32
            }, g.ctz = g.countTrailingZeros, g.and = function(v) {
                if (!G(v)) v = H(v);
                return W(this.low & v.low, this.high & v.high, this.unsigned)
            }, g.or = function(v) {
                if (!G(v)) v = H(v);
                return W(this.low | v.low, this.high | v.high, this.unsigned)
            }, g.xor = function(v) {
                if (!G(v)) v = H(v);
                return W(this.low ^ v.low, this.high ^ v.high, this.unsigned)
            }, g.shiftLeft = function(v) {
                if (G(v)) v = v.toInt();
                if ((v &= 63) === 0) return this;
                else if (v < 32) return W(this.low << v, this.high << v | this.low >>> 32 - v, this.unsigned);
                else return W(0, this.low << v - 32, this.unsigned)
            }, g.shl = g.shiftLeft, g.shiftRight = function(v) {
                if (G(v)) v = v.toInt();
                if ((v &= 63) === 0) return this;
                else if (v < 32) return W(this.low >>> v | this.high << 32 - v, this.high >> v, this.unsigned);
                else return W(this.high >> v - 32, this.high >= 0 ? 0 : -1, this.unsigned)
            }, g.shr = g.shiftRight, g.shiftRightUnsigned = function(v) {
                if (G(v)) v = v.toInt();
                if ((v &= 63) === 0) return this;
                if (v < 32) return W(this.low >>> v | this.high << 32 - v, this.high >>> v, this.unsigned);
                if (v === 32) return W(this.high, 0, this.unsigned);
                return W(this.high >>> v - 32, 0, this.unsigned)
            }, g.shru = g.shiftRightUnsigned, g.shr_u = g.shiftRightUnsigned, g.rotateLeft = function(v) {
                var d;
                if (G(v)) v = v.toInt();
                if ((v &= 63) === 0) return this;
                if (v === 32) return W(this.high, this.low, this.unsigned);
                if (v < 32) return d = 32 - v, W(this.low << v | this.high >>> d, this.high << v | this.low >>> d, this.unsigned);
                return v -= 32, d = 32 - v, W(this.high << v | this.low >>> d, this.low << v | this.high >>> d, this.unsigned)
            }, g.rotl = g.rotateLeft, g.rotateRight = function(v) {
                var d;
                if (G(v)) v = v.toInt();
                if ((v &= 63) === 0) return this;
                if (v === 32) return W(this.high, this.low, this.unsigned);
                if (v < 32) return d = 32 - v, W(this.high << d | this.low >>> v, this.low << d | this.high >>> v, this.unsigned);
                return v -= 32, d = 32 - v, W(this.low << d | this.high >>> v, this.high << d | this.low >>> v, this.unsigned)
            }, g.rotr = g.rotateRight, g.toSigned = function() {
                if (!this.unsigned) return this;
                return W(this.low, this.high, !1)
            }, g.toUnsigned = function() {
                if (this.unsigned) return this;
                return W(this.low, this.high, !0)
            }, g.toBytes = function(v) {
                return v ? this.toBytesLE() : this.toBytesBE()
            }, g.toBytesLE = function() {
                var v = this.high,
                    d = this.low;
                return [d & 255, d >>> 8 & 255, d >>> 16 & 255, d >>> 24, v & 255, v >>> 8 & 255, v >>> 16 & 255, v >>> 24]
            }, g.toBytesBE = function() {
                var v = this.high,
                    d = this.low;
                return [v >>> 24, v >>> 16 & 255, v >>> 8 & 255, v & 255, d >>> 24, d >>> 16 & 255, d >>> 8 & 255, d & 255]
            }, B.fromBytes = function(v, d, e) {
                return e ? B.fromBytesLE(v, d) : B.fromBytesBE(v, d)
            }, B.fromBytesLE = function(v, d) {
                return new B(v[0] | v[1] << 8 | v[2] << 16 | v[3] << 24, v[4] | v[5] << 8 | v[6] << 16 | v[7] << 24, d)
            }, B.fromBytesBE = function(v, d) {
                return new B(v[4] << 24 | v[5] << 16 | v[6] << 8 | v[7], v[0] << 24 | v[1] << 16 | v[2] << 8 | v[3], d)
            }, typeof BigInt === "function") B.fromBigInt = function(v, d) {
            var e = Number(BigInt.asIntN(32, v)),
                QA = Number(BigInt.asIntN(32, v >> BigInt(32)));
            return W(e, QA, d)
        }, B.fromValue = function(v, d) {
            if (typeof v === "bigint") return fromBigInt(v, d);
            return H(v, d)
        }, g.toBigInt = function() {
            var v = BigInt(this.low >>> 0),
                d = BigInt(this.unsigned ? this.high >>> 0 : this.high);
            return d << BigInt(32) | v
        };
        var s = A.default = B
    })
});
