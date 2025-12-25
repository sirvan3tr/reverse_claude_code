var dk = U((JX0) => {
    var k9 = JX0;
    k9.asPromise = BX0();
    k9.base64 = PK2();
    k9.EventEmitter = xK2();
    k9.float = gK2();
    k9.inquire = ZX0();
    k9.utf8 = dK2();
    k9.pool = cK2();
    k9.LongBits = iK2();
    k9.isNode = Boolean(typeof global < "u" && global && global.process && global.process.versions && global.process.versions.node);
    k9.global = k9.isNode && global || typeof window < "u" && window || typeof self < "u" && self || JX0;
    k9.emptyArray = Object.freeze ? Object.freeze([]) : [];
    k9.emptyObject = Object.freeze ? Object.freeze({}) : {};
    k9.isInteger = Number.isInteger || function(Q) {
        return typeof Q === "number" && isFinite(Q) && Math.floor(Q) === Q
    };
    k9.isString = function(Q) {
        return typeof Q === "string" || Q instanceof String
    };
    k9.isObject = function(Q) {
        return Q && typeof Q === "object"
    };
    k9.isset = k9.isSet = function(Q, B) {
        var G = Q[B];
        if (G != null && Q.hasOwnProperty(B)) return typeof G !== "object" || (Array.isArray(G) ? G.length : Object.keys(G).length) > 0;
        return !1
    };
    k9.Buffer = function() {
        try {
            var A = k9.inquire("buffer").Buffer;
            return A.prototype.utf8Write ? A : null
        } catch (Q) {
            return null
        }
    }();
    k9._Buffer_from = null;
    k9._Buffer_allocUnsafe = null;
    k9.newBuffer = function(Q) {
        return typeof Q === "number" ? k9.Buffer ? k9._Buffer_allocUnsafe(Q) : new k9.Array(Q) : k9.Buffer ? k9._Buffer_from(Q) : typeof Uint8Array > "u" ? Q : new Uint8Array(Q)
    };
    k9.Array = typeof Uint8Array < "u" ? Uint8Array : Array;
    k9.Long = k9.global.dcodeIO && k9.global.dcodeIO.Long || k9.global.Long || k9.inquire("long");
    k9.key2Re = /^true|false|0|1$/;
    k9.key32Re = /^-?(?:0|[1-9][0-9]*)$/;
    k9.key64Re = /^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/;
    k9.longToHash = function(Q) {
        return Q ? k9.LongBits.from(Q).toHash() : k9.LongBits.zeroHash
    };
    k9.longFromHash = function(Q, B) {
        var G = k9.LongBits.fromHash(Q);
        if (k9.Long) return k9.Long.fromBits(G.lo, G.hi, B);
        return G.toNumber(Boolean(B))
    };

    function nK2(A, Q, B) {
        for (var G = Object.keys(Q), Z = 0; Z < G.length; ++Z)
            if (A[G[Z]] === void 0 || !B) A[G[Z]] = Q[G[Z]];
        return A
    }
    k9.merge = nK2;
    k9.lcFirst = function(Q) {
        return Q.charAt(0).toLowerCase() + Q.substring(1)
    };

    function aK2(A) {
        function Q(B, G) {
            if (!(this instanceof Q)) return new Q(B, G);
            if (Object.defineProperty(this, "message", {
                    get: function() {
                        return B
                    }
                }), Error.captureStackTrace) Error.captureStackTrace(this, Q);
            else Object.defineProperty(this, "stack", {
                value: Error().stack || ""
            });
            if (G) nK2(this, G)
        }
        return Q.prototype = Object.create(Error.prototype, {
            constructor: {
                value: Q,
                writable: !0,
                enumerable: !1,
                configurable: !0
            },
            name: {
                get: function() {
                    return A
                },
                set: void 0,
                enumerable: !1,
                configurable: !0
            },
            toString: {
                value: function() {
                    return this.name + ": " + this.message
                },
                writable: !0,
                enumerable: !1,
                configurable: !0
            }
        }), Q
    }
    k9.newError = aK2;
    k9.ProtocolError = aK2("ProtocolError");
    k9.oneOfGetter = function(Q) {
        var B = {};
        for (var G = 0; G < Q.length; ++G) B[Q[G]] = 1;
        return function() {
            for (var Z = Object.keys(this), Y = Z.length - 1; Y > -1; --Y)
                if (B[Z[Y]] === 1 && this[Z[Y]] !== void 0 && this[Z[Y]] !== null) return Z[Y]
        }
    };
    k9.oneOfSetter = function(Q) {
        return function(B) {
            for (var G = 0; G < Q.length; ++G)
                if (Q[G] !== B) delete this[Q[G]]
        }
    };
    k9.toJSONOptions = {
        longs: String,
        enums: String,
        bytes: String,
        json: !0
    };
    k9._configure = function() {
        var A = k9.Buffer;
        if (!A) {
            k9._Buffer_from = k9._Buffer_allocUnsafe = null;
            return
        }
        k9._Buffer_from = A.from !== Uint8Array.from && A.from || function(B, G) {
            return new A(B, G)
        }, k9._Buffer_allocUnsafe = A.allocUnsafe || function(B) {
            return new A(B)
        }
    }
});
