var iJ2 = U((cJ2) => {
    Object.defineProperty(cJ2, "__esModule", {
        value: !0
    });
    cJ2.LogarithmMapping = void 0;
    var AVA = SJ0(),
        mJ2 = DG1(),
        dJ2 = FG1();
    class pJ2 {
        _scale;
        _scaleFactor;
        _inverseFactor;
        constructor(A) {
            this._scale = A, this._scaleFactor = mJ2.ldexp(Math.LOG2E, A), this._inverseFactor = mJ2.ldexp(Math.LN2, -A)
        }
        mapToIndex(A) {
            if (A <= AVA.MIN_VALUE) return this._minNormalLowerBoundaryIndex() - 1;
            if (AVA.getSignificand(A) === 0) return (AVA.getNormalBase2(A) << this._scale) - 1;
            let Q = Math.floor(Math.log(A) * this._scaleFactor),
                B = this._maxNormalLowerBoundaryIndex();
            if (Q >= B) return B;
            return Q
        }
        lowerBoundary(A) {
            let Q = this._maxNormalLowerBoundaryIndex();
            if (A >= Q) {
                if (A === Q) return 2 * Math.exp((A - (1 << this._scale)) / this._scaleFactor);
                throw new dJ2.MappingError(`overflow: ${A} is > maximum lower boundary: ${Q}`)
            }
            let B = this._minNormalLowerBoundaryIndex();
            if (A <= B) {
                if (A === B) return AVA.MIN_VALUE;
                else if (A === B - 1) return Math.exp((A + (1 << this._scale)) / this._scaleFactor) / 2;
                throw new dJ2.MappingError(`overflow: ${A} is < minimum lower boundary: ${B}`)
            }
            return Math.exp(A * this._inverseFactor)
        }
        get scale() {
            return this._scale
        }
        _minNormalLowerBoundaryIndex() {
            return AVA.MIN_NORMAL_EXPONENT << this._scale
        }
        _maxNormalLowerBoundaryIndex() {
            return (AVA.MAX_NORMAL_EXPONENT + 1 << this._scale) - 1
        }
    }
    cJ2.LogarithmMapping = pJ2
});
