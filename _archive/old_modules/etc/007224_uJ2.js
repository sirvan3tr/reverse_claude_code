var uJ2 = U((hJ2) => {
    Object.defineProperty(hJ2, "__esModule", {
        value: !0
    });
    hJ2.ExponentMapping = void 0;
    var eKA = SJ0(),
        TW5 = DG1(),
        bJ2 = FG1();
    class fJ2 {
        _shift;
        constructor(A) {
            this._shift = -A
        }
        mapToIndex(A) {
            if (A < eKA.MIN_VALUE) return this._minNormalLowerBoundaryIndex();
            let Q = eKA.getNormalBase2(A),
                B = this._rightShift(eKA.getSignificand(A) - 1, eKA.SIGNIFICAND_WIDTH);
            return Q + B >> this._shift
        }
        lowerBoundary(A) {
            let Q = this._minNormalLowerBoundaryIndex();
            if (A < Q) throw new bJ2.MappingError(`underflow: ${A} is < minimum lower boundary: ${Q}`);
            let B = this._maxNormalLowerBoundaryIndex();
            if (A > B) throw new bJ2.MappingError(`overflow: ${A} is > maximum lower boundary: ${B}`);
            return TW5.ldexp(1, A << this._shift)
        }
        get scale() {
            if (this._shift === 0) return 0;
            return -this._shift
        }
        _minNormalLowerBoundaryIndex() {
            let A = eKA.MIN_NORMAL_EXPONENT >> this._shift;
            if (this._shift < 2) A--;
            return A
        }
        _maxNormalLowerBoundaryIndex() {
            return eKA.MAX_NORMAL_EXPONENT >> this._shift
        }
        _rightShift(A, Q) {
            return Math.floor(A * Math.pow(2, -Q))
        }
    }
    hJ2.ExponentMapping = fJ2
});
