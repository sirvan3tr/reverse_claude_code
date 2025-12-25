var bW2 = U((vW2) => {
    Object.defineProperty(vW2, "__esModule", {
        value: !0
    });
    vW2.MeterSelector = void 0;
    var nJ0 = OG1();
    class yW2 {
        _nameFilter;
        _versionFilter;
        _schemaUrlFilter;
        constructor(A) {
            this._nameFilter = new nJ0.ExactPredicate(A?.name), this._versionFilter = new nJ0.ExactPredicate(A?.version), this._schemaUrlFilter = new nJ0.ExactPredicate(A?.schemaUrl)
        }
        getNameFilter() {
            return this._nameFilter
        }
        getVersionFilter() {
            return this._versionFilter
        }
        getSchemaUrlFilter() {
            return this._schemaUrlFilter
        }
    }
    vW2.MeterSelector = yW2
});
