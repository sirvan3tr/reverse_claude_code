var xW2 = U((PW2) => {
    Object.defineProperty(PW2, "__esModule", {
        value: !0
    });
    PW2.InstrumentSelector = void 0;
    var jW2 = OG1();
    class TW2 {
        _nameFilter;
        _type;
        _unitFilter;
        constructor(A) {
            this._nameFilter = new jW2.PatternPredicate(A?.name ?? "*"), this._type = A?.type, this._unitFilter = new jW2.ExactPredicate(A?.unit)
        }
        getType() {
            return this._type
        }
        getNameFilter() {
            return this._nameFilter
        }
        getUnitFilter() {
            return this._unitFilter
        }
    }
    PW2.InstrumentSelector = TW2
});
