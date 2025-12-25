class FMA {
    constructor(A) {
        this._contextMap = A instanceof FMA ? new Map(A._contextMap) : new Map
    }
    setValue(A, Q) {
        let B = new FMA(this);
        return B._contextMap.set(A, Q), B
    }
    getValue(A) {
        return this._contextMap.get(A)
    }
    deleteValue(A) {
        let Q = new FMA(this);
        return Q._contextMap.delete(A), Q
    }
}
