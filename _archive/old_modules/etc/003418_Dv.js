var Dv = U((iWG, QVB) => {
    var AVB = function(A) {
            return typeof A < "u" && A !== null
        },
        ie8 = function(A) {
            return typeof A === "object"
        },
        ne8 = function(A) {
            return Object.prototype.toString.call(A) === "[object Object]"
        },
        ae8 = function(A) {
            return typeof A === "function"
        },
        oe8 = function(A) {
            return typeof A === "boolean"
        },
        re8 = function(A) {
            return A instanceof Buffer
        },
        se8 = function(A) {
            if (AVB(A)) switch (A.constructor) {
                case Uint8Array:
                case Uint8ClampedArray:
                case Int8Array:
                case Uint16Array:
                case Int16Array:
                case Uint32Array:
                case Int32Array:
                case Float32Array:
                case Float64Array:
                    return !0
            }
            return !1
        },
        te8 = function(A) {
            return A instanceof ArrayBuffer
        },
        ee8 = function(A) {
            return typeof A === "string" && A.length > 0
        },
        AA3 = function(A) {
            return typeof A === "number" && !Number.isNaN(A)
        },
        QA3 = function(A) {
            return Number.isInteger(A)
        },
        BA3 = function(A, Q, B) {
            return A >= Q && A <= B
        },
        GA3 = function(A, Q) {
            return Q.includes(A)
        },
        ZA3 = function(A, Q, B) {
            return Error(`Expected ${Q} for ${A} but received ${B} of type ${typeof B}`)
        },
        YA3 = function(A, Q) {
            return Q.message = A.message, Q
        };
    QVB.exports = {
        defined: AVB,
        object: ie8,
        plainObject: ne8,
        fn: ae8,
        bool: oe8,
        buffer: re8,
        typedArray: se8,
        arrayBuffer: te8,
        string: ee8,
        number: AA3,
        integer: QA3,
        inRange: BA3,
        inArray: GA3,
        invalidParameterError: ZA3,
        nativeError: YA3
    }
});
