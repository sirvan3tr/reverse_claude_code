var CZ0 = U((I32) => {
    Object.defineProperty(I32, "__esModule", {
        value: !0
    });
    I32.Message = I32.NotificationType9 = I32.NotificationType8 = I32.NotificationType7 = I32.NotificationType6 = I32.NotificationType5 = I32.NotificationType4 = I32.NotificationType3 = I32.NotificationType2 = I32.NotificationType1 = I32.NotificationType0 = I32.NotificationType = I32.RequestType9 = I32.RequestType8 = I32.RequestType7 = I32.RequestType6 = I32.RequestType5 = I32.RequestType4 = I32.RequestType3 = I32.RequestType2 = I32.RequestType1 = I32.RequestType = I32.RequestType0 = I32.AbstractMessageSignature = I32.ParameterStructures = I32.ResponseError = I32.ErrorCodes = void 0;
    var N2A = XKA(),
        EZ0;
    (function(A) {
        A.ParseError = -32700, A.InvalidRequest = -32600, A.MethodNotFound = -32601, A.InvalidParams = -32602, A.InternalError = -32603, A.jsonrpcReservedErrorRangeStart = -32099, A.serverErrorStart = -32099, A.MessageWriteError = -32099, A.MessageReadError = -32098, A.PendingResponseRejected = -32097, A.ConnectionInactive = -32096, A.ServerNotInitialized = -32002, A.UnknownErrorCode = -32001, A.jsonrpcReservedErrorRangeEnd = -32000, A.serverErrorEnd = -32000
    })(EZ0 || (I32.ErrorCodes = EZ0 = {}));
    class zZ0 extends Error {
        constructor(A, Q, B) {
            super(Q);
            this.code = N2A.number(A) ? A : EZ0.UnknownErrorCode, this.data = B, Object.setPrototypeOf(this, zZ0.prototype)
        }
        toJson() {
            let A = {
                code: this.code,
                message: this.message
            };
            if (this.data !== void 0) A.data = this.data;
            return A
        }
    }
    I32.ResponseError = zZ0;
    class Fz {
        constructor(A) {
            this.kind = A
        }
        static is(A) {
            return A === Fz.auto || A === Fz.byName || A === Fz.byPosition
        }
        toString() {
            return this.kind
        }
    }
    I32.ParameterStructures = Fz;
    Fz.auto = new Fz("auto");
    Fz.byPosition = new Fz("byPosition");
    Fz.byName = new Fz("byName");
    class tJ {
        constructor(A, Q) {
            this.method = A, this.numberOfParams = Q
        }
        get parameterStructures() {
            return Fz.auto
        }
    }
    I32.AbstractMessageSignature = tJ;
    class u82 extends tJ {
        constructor(A) {
            super(A, 0)
        }
    }
    I32.RequestType0 = u82;
    class m82 extends tJ {
        constructor(A, Q = Fz.auto) {
            super(A, 1);
            this._parameterStructures = Q
        }
        get parameterStructures() {
            return this._parameterStructures
        }
    }
    I32.RequestType = m82;
    class d82 extends tJ {
        constructor(A, Q = Fz.auto) {
            super(A, 1);
            this._parameterStructures = Q
        }
        get parameterStructures() {
            return this._parameterStructures
        }
    }
    I32.RequestType1 = d82;
    class p82 extends tJ {
        constructor(A) {
            super(A, 2)
        }
    }
    I32.RequestType2 = p82;
    class c82 extends tJ {
        constructor(A) {
            super(A, 3)
        }
    }
    I32.RequestType3 = c82;
    class l82 extends tJ {
        constructor(A) {
            super(A, 4)
        }
    }
    I32.RequestType4 = l82;
    class i82 extends tJ {
        constructor(A) {
            super(A, 5)
        }
    }
    I32.RequestType5 = i82;
    class n82 extends tJ {
        constructor(A) {
            super(A, 6)
        }
    }
    I32.RequestType6 = n82;
    class a82 extends tJ {
        constructor(A) {
            super(A, 7)
        }
    }
    I32.RequestType7 = a82;
    class o82 extends tJ {
        constructor(A) {
            super(A, 8)
        }
    }
    I32.RequestType8 = o82;
    class r82 extends tJ {
        constructor(A) {
            super(A, 9)
        }
    }
    I32.RequestType9 = r82;
    class s82 extends tJ {
        constructor(A, Q = Fz.auto) {
            super(A, 1);
            this._parameterStructures = Q
        }
        get parameterStructures() {
            return this._parameterStructures
        }
    }
    I32.NotificationType = s82;
    class t82 extends tJ {
        constructor(A) {
            super(A, 0)
        }
    }
    I32.NotificationType0 = t82;
    class e82 extends tJ {
        constructor(A, Q = Fz.auto) {
            super(A, 1);
            this._parameterStructures = Q
        }
        get parameterStructures() {
            return this._parameterStructures
        }
    }
    I32.NotificationType1 = e82;
    class A32 extends tJ {
        constructor(A) {
            super(A, 2)
        }
    }
    I32.NotificationType2 = A32;
    class Q32 extends tJ {
        constructor(A) {
            super(A, 3)
        }
    }
    I32.NotificationType3 = Q32;
    class B32 extends tJ {
        constructor(A) {
            super(A, 4)
        }
    }
    I32.NotificationType4 = B32;
    class G32 extends tJ {
        constructor(A) {
            super(A, 5)
        }
    }
    I32.NotificationType5 = G32;
    class Z32 extends tJ {
        constructor(A) {
            super(A, 6)
        }
    }
    I32.NotificationType6 = Z32;
    class Y32 extends tJ {
        constructor(A) {
            super(A, 7)
        }
    }
    I32.NotificationType7 = Y32;
    class J32 extends tJ {
        constructor(A) {
            super(A, 8)
        }
    }
    I32.NotificationType8 = J32;
    class X32 extends tJ {
        constructor(A) {
            super(A, 9)
        }
    }
    I32.NotificationType9 = X32;
    var g82;
    (function(A) {
        function Q(Z) {
            let Y = Z;
            return Y && N2A.string(Y.method) && (N2A.string(Y.id) || N2A.number(Y.id))
        }
        A.isRequest = Q;

        function B(Z) {
            let Y = Z;
            return Y && N2A.string(Y.method) && Z.id === void 0
        }
        A.isNotification = B;

        function G(Z) {
            let Y = Z;
            return Y && (Y.result !== void 0 || !!Y.error) && (N2A.string(Y.id) || N2A.number(Y.id) || Y.id === null)
        }
        A.isResponse = G
    })(g82 || (I32.Message = g82 = {}))
});
