var d01 = U((uOB) => {
    function HZ(A, Q, B) {
        if (B.globals) A = B.globals[A.name];
        return new A(`${B.context?B.context:"Value"} ${Q}.`)
    }

    function fJA(A, Q) {
        if (typeof A === "bigint") throw HZ(TypeError, "is a BigInt which cannot be converted to a number", Q);
        if (!Q.globals) return Number(A);
        return Q.globals.Number(A)
    }

    function hOB(A) {
        if (A > 0 && A % 1 === 0.5 && (A & 1) === 0 || A < 0 && A % 1 === -0.5 && (A & 1) === 1) return xOA(Math.floor(A));
        return xOA(Math.round(A))
    }

    function m01(A) {
        return xOA(Math.trunc(A))
    }

    function fOB(A) {
        return A < 0 ? -1 : 1
    }

    function kX3(A, Q) {
        let B = A % Q;
        if (fOB(Q) !== fOB(B)) return B + Q;
        return B
    }

    function xOA(A) {
        return A === 0 ? 0 : A
    }

    function hJA(A, {
        unsigned: Q
    }) {
        let B, G;
        if (Q) B = 0, G = 2 ** A - 1;
        else B = -(2 ** (A - 1)), G = 2 ** (A - 1) - 1;
        let Z = 2 ** A,
            Y = 2 ** (A - 1);
        return (J, X = {}) => {
            let I = fJA(J, X);
            if (I = xOA(I), X.enforceRange) {
                if (!Number.isFinite(I)) throw HZ(TypeError, "is not a finite number", X);
                if (I = m01(I), I < B || I > G) throw HZ(TypeError, `is outside the accepted range of ${B} to ${G}, inclusive`, X);
                return I
            }
            if (!Number.isNaN(I) && X.clamp) return I = Math.min(Math.max(I, B), G), I = hOB(I), I;
            if (!Number.isFinite(I) || I === 0) return 0;
            if (I = m01(I), I >= B && I <= G) return I;
            if (I = kX3(I, Z), !Q && I >= Y) return I - Z;
            return I
        }
    }

    function gOB(A, {
        unsigned: Q
    }) {
        let B = Number.MAX_SAFE_INTEGER,
            G = Q ? 0 : Number.MIN_SAFE_INTEGER,
            Z = Q ? BigInt.asUintN : BigInt.asIntN;
        return (Y, J = {}) => {
            let X = fJA(Y, J);
            if (X = xOA(X), J.enforceRange) {
                if (!Number.isFinite(X)) throw HZ(TypeError, "is not a finite number", J);
                if (X = m01(X), X < G || X > B) throw HZ(TypeError, `is outside the accepted range of ${G} to ${B}, inclusive`, J);
                return X
            }
            if (!Number.isNaN(X) && J.clamp) return X = Math.min(Math.max(X, G), B), X = hOB(X), X;
            if (!Number.isFinite(X) || X === 0) return 0;
            let I = BigInt(m01(X));
            return I = Z(A, I), Number(I)
        }
    }
    uOB.any = (A) => {
        return A
    };
    uOB.undefined = () => {
        return
    };
    uOB.boolean = (A) => {
        return Boolean(A)
    };
    uOB.byte = hJA(8, {
        unsigned: !1
    });
    uOB.octet = hJA(8, {
        unsigned: !0
    });
    uOB.short = hJA(16, {
        unsigned: !1
    });
    uOB["unsigned short"] = hJA(16, {
        unsigned: !0
    });
    uOB.long = hJA(32, {
        unsigned: !1
    });
    uOB["unsigned long"] = hJA(32, {
        unsigned: !0
    });
    uOB["long long"] = gOB(64, {
        unsigned: !1
    });
    uOB["unsigned long long"] = gOB(64, {
        unsigned: !0
    });
    uOB.double = (A, Q = {}) => {
        let B = fJA(A, Q);
        if (!Number.isFinite(B)) throw HZ(TypeError, "is not a finite floating-point value", Q);
        return B
    };
    uOB["unrestricted double"] = (A, Q = {}) => {
        return fJA(A, Q)
    };
    uOB.float = (A, Q = {}) => {
        let B = fJA(A, Q);
        if (!Number.isFinite(B)) throw HZ(TypeError, "is not a finite floating-point value", Q);
        if (Object.is(B, -0)) return B;
        let G = Math.fround(B);
        if (!Number.isFinite(G)) throw HZ(TypeError, "is outside the range of a single-precision floating-point value", Q);
        return G
    };
    uOB["unrestricted float"] = (A, Q = {}) => {
        let B = fJA(A, Q);
        if (isNaN(B)) return B;
        if (Object.is(B, -0)) return B;
        return Math.fround(B)
    };
    uOB.DOMString = (A, Q = {}) => {
        if (Q.treatNullAsEmptyString && A === null) return "";
        if (typeof A === "symbol") throw HZ(TypeError, "is a symbol, which cannot be converted to a string", Q);
        return (Q.globals ? Q.globals.String : String)(A)
    };
    uOB.ByteString = (A, Q = {}) => {
        let B = uOB.DOMString(A, Q),
            G;
        for (let Z = 0;
            (G = B.codePointAt(Z)) !== void 0; ++Z)
            if (G > 255) throw HZ(TypeError, "is not a valid ByteString", Q);
        return B
    };
    uOB.USVString = (A, Q = {}) => {
        let B = uOB.DOMString(A, Q),
            G = B.length,
            Z = [];
        for (let Y = 0; Y < G; ++Y) {
            let J = B.charCodeAt(Y);
            if (J < 55296 || J > 57343) Z.push(String.fromCodePoint(J));
            else if (56320 <= J && J <= 57343) Z.push(String.fromCodePoint(65533));
            else if (Y === G - 1) Z.push(String.fromCodePoint(65533));
            else {
                let X = B.charCodeAt(Y + 1);
                if (56320 <= X && X <= 57343) {
                    let I = J & 1023,
                        W = X & 1023;
                    Z.push(String.fromCodePoint(65536 + 1024 * I + W)), ++Y
                } else Z.push(String.fromCodePoint(65533))
            }
        }
        return Z.join("")
    };
    uOB.object = (A, Q = {}) => {
        if (A === null || typeof A !== "object" && typeof A !== "function") throw HZ(TypeError, "is not an object", Q);
        return A
    };
    var bX3 = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get,
        fX3 = typeof SharedArrayBuffer === "function" ? Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, "byteLength").get : null;

    function Ar1(A) {
        try {
            return bX3.call(A), !0
        } catch {
            return !1
        }
    }

    function kJA(A) {
        try {
            return fX3.call(A), !0
        } catch {
            return !1
        }
    }

    function bJA(A) {
        try {
            return new Uint8Array(A), !1
        } catch {
            return !0
        }
    }
    uOB.ArrayBuffer = (A, Q = {}) => {
        if (!Ar1(A)) {
            if (Q.allowShared && !kJA(A)) throw HZ(TypeError, "is not an ArrayBuffer or SharedArrayBuffer", Q);
            throw HZ(TypeError, "is not an ArrayBuffer", Q)
        }
        if (bJA(A)) throw HZ(TypeError, "is a detached ArrayBuffer", Q);
        return A
    };
    var hX3 = Object.getOwnPropertyDescriptor(DataView.prototype, "byteLength").get;
    uOB.DataView = (A, Q = {}) => {
        try {
            hX3.call(A)
        } catch (B) {
            throw HZ(TypeError, "is not a DataView", Q)
        }
        if (!Q.allowShared && kJA(A.buffer)) throw HZ(TypeError, "is backed by a SharedArrayBuffer, which is not allowed", Q);
        if (bJA(A.buffer)) throw HZ(TypeError, "is backed by a detached ArrayBuffer", Q);
        return A
    };
    var gX3 = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array).prototype, Symbol.toStringTag).get;
    [Int8Array, Int16Array, Int32Array, Uint8Array, Uint16Array, Uint32Array, Uint8ClampedArray, Float32Array, Float64Array].forEach((A) => {
        let {
            name: Q
        } = A, B = /^[AEIOU]/u.test(Q) ? "an" : "a";
        uOB[Q] = (G, Z = {}) => {
            if (!ArrayBuffer.isView(G) || gX3.call(G) !== Q) throw HZ(TypeError, `is not ${B} ${Q} object`, Z);
            if (!Z.allowShared && kJA(G.buffer)) throw HZ(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", Z);
            if (bJA(G.buffer)) throw HZ(TypeError, "is a view on a detached ArrayBuffer", Z);
            return G
        }
    });
    uOB.ArrayBufferView = (A, Q = {}) => {
        if (!ArrayBuffer.isView(A)) throw HZ(TypeError, "is not a view on an ArrayBuffer or SharedArrayBuffer", Q);
        if (!Q.allowShared && kJA(A.buffer)) throw HZ(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", Q);
        if (bJA(A.buffer)) throw HZ(TypeError, "is a view on a detached ArrayBuffer", Q);
        return A
    };
    uOB.BufferSource = (A, Q = {}) => {
        if (ArrayBuffer.isView(A)) {
            if (!Q.allowShared && kJA(A.buffer)) throw HZ(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", Q);
            if (bJA(A.buffer)) throw HZ(TypeError, "is a view on a detached ArrayBuffer", Q);
            return A
        }
        if (!Q.allowShared && !Ar1(A)) throw HZ(TypeError, "is not an ArrayBuffer or a view on one", Q);
        if (Q.allowShared && !kJA(A) && !Ar1(A)) throw HZ(TypeError, "is not an ArrayBuffer, SharedArrayBuffer, or a view on one", Q);
        if (bJA(A)) throw HZ(TypeError, "is a detached ArrayBuffer", Q);
        return A
    };
    uOB.DOMTimeStamp = uOB["unsigned long long"]
});
