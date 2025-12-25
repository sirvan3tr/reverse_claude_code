var vXB = U((IZG, yXB) => {
    var {
        kForOnEventAttribute: TNA,
        kListener: gc1
    } = Og(), RXB = Symbol("kCode"), _XB = Symbol("kData"), jXB = Symbol("kError"), TXB = Symbol("kMessage"), PXB = Symbol("kReason"), FYA = Symbol("kTarget"), SXB = Symbol("kType"), xXB = Symbol("kWasClean");
    class Li {
        constructor(A) {
            this[FYA] = null, this[SXB] = A
        }
        get target() {
            return this[FYA]
        }
        get type() {
            return this[SXB]
        }
    }
    Object.defineProperty(Li.prototype, "target", {
        enumerable: !0
    });
    Object.defineProperty(Li.prototype, "type", {
        enumerable: !0
    });
    class EYA extends Li {
        constructor(A, Q = {}) {
            super(A);
            this[RXB] = Q.code === void 0 ? 0 : Q.code, this[PXB] = Q.reason === void 0 ? "" : Q.reason, this[xXB] = Q.wasClean === void 0 ? !1 : Q.wasClean
        }
        get code() {
            return this[RXB]
        }
        get reason() {
            return this[PXB]
        }
        get wasClean() {
            return this[xXB]
        }
    }
    Object.defineProperty(EYA.prototype, "code", {
        enumerable: !0
    });
    Object.defineProperty(EYA.prototype, "reason", {
        enumerable: !0
    });
    Object.defineProperty(EYA.prototype, "wasClean", {
        enumerable: !0
    });
    class PNA extends Li {
        constructor(A, Q = {}) {
            super(A);
            this[jXB] = Q.error === void 0 ? null : Q.error, this[TXB] = Q.message === void 0 ? "" : Q.message
        }
        get error() {
            return this[jXB]
        }
        get message() {
            return this[TXB]
        }
    }
    Object.defineProperty(PNA.prototype, "error", {
        enumerable: !0
    });
    Object.defineProperty(PNA.prototype, "message", {
        enumerable: !0
    });
    class jtA extends Li {
        constructor(A, Q = {}) {
            super(A);
            this[_XB] = Q.data === void 0 ? null : Q.data
        }
        get data() {
            return this[_XB]
        }
    }
    Object.defineProperty(jtA.prototype, "data", {
        enumerable: !0
    });
    var mr8 = {
        addEventListener(A, Q, B = {}) {
            for (let Z of this.listeners(A))
                if (!B[TNA] && Z[gc1] === Q && !Z[TNA]) return;
            let G;
            if (A === "message") G = function(Y, J) {
                let X = new jtA("message", {
                    data: J ? Y : Y.toString()
                });
                X[FYA] = this, _tA(Q, this, X)
            };
            else if (A === "close") G = function(Y, J) {
                let X = new EYA("close", {
                    code: Y,
                    reason: J.toString(),
                    wasClean: this._closeFrameReceived && this._closeFrameSent
                });
                X[FYA] = this, _tA(Q, this, X)
            };
            else if (A === "error") G = function(Y) {
                let J = new PNA("error", {
                    error: Y,
                    message: Y.message
                });
                J[FYA] = this, _tA(Q, this, J)
            };
            else if (A === "open") G = function() {
                let Y = new Li("open");
                Y[FYA] = this, _tA(Q, this, Y)
            };
            else return;
            if (G[TNA] = !!B[TNA], G[gc1] = Q, B.once) this.once(A, G);
            else this.on(A, G)
        },
        removeEventListener(A, Q) {
            for (let B of this.listeners(A))
                if (B[gc1] === Q && !B[TNA]) {
                    this.removeListener(A, B);
                    break
                }
        }
    };
    yXB.exports = {
        CloseEvent: EYA,
        ErrorEvent: PNA,
        Event: Li,
        EventTarget: mr8,
        MessageEvent: jtA
    };

    function _tA(A, Q, B) {
        if (typeof A === "object" && A.handleEvent) A.handleEvent.call(A, B);
        else A.call(Q, B)
    }
});
