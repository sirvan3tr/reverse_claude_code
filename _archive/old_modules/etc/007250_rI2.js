var rI2 = U((aI2) => {
    Object.defineProperty(aI2, "__esModule", {
        value: !0
    });
    aI2.BatchObservableResultImpl = aI2.ObservableResultImpl = void 0;
    var YVA = y9(),
        lI2 = _SA(),
        rK5 = qG1();
    class iI2 {
        _instrumentName;
        _valueType;
        _buffer = new lI2.AttributeHashMap;
        constructor(A, Q) {
            this._instrumentName = A, this._valueType = Q
        }
        observe(A, Q = {}) {
            if (typeof A !== "number") {
                YVA.diag.warn(`non-number value provided to metric ${this._instrumentName}: ${A}`);
                return
            }
            if (this._valueType === YVA.ValueType.INT && !Number.isInteger(A)) {
                if (YVA.diag.warn(`INT value type cannot accept a floating-point value for ${this._instrumentName}, ignoring the fractional digits.`), A = Math.trunc(A), !Number.isInteger(A)) return
            }
            this._buffer.set(Q, A)
        }
    }
    aI2.ObservableResultImpl = iI2;
    class nI2 {
        _buffer = new Map;
        observe(A, Q, B = {}) {
            if (!(0, rK5.isObservableInstrument)(A)) return;
            let G = this._buffer.get(A);
            if (G == null) G = new lI2.AttributeHashMap, this._buffer.set(A, G);
            if (typeof Q !== "number") {
                YVA.diag.warn(`non-number value provided to metric ${A._descriptor.name}: ${Q}`);
                return
            }
            if (A._descriptor.valueType === YVA.ValueType.INT && !Number.isInteger(Q)) {
                if (YVA.diag.warn(`INT value type cannot accept a floating-point value for ${A._descriptor.name}, ignoring the fractional digits.`), Q = Math.trunc(Q), !Number.isInteger(Q)) return
            }
            G.set(B, Q)
        }
    }
    aI2.BatchObservableResultImpl = nI2
});
