var _SA = U((UI2) => {
    Object.defineProperty(UI2, "__esModule", {
        value: !0
    });
    UI2.AttributeHashMap = UI2.HashMap = void 0;
    var xK5 = fP();
    class mJ0 {
        _hash;
        _valueMap = new Map;
        _keyMap = new Map;
        constructor(A) {
            this._hash = A
        }
        get(A, Q) {
            return Q ??= this._hash(A), this._valueMap.get(Q)
        }
        getOrDefault(A, Q) {
            let B = this._hash(A);
            if (this._valueMap.has(B)) return this._valueMap.get(B);
            let G = Q();
            if (!this._keyMap.has(B)) this._keyMap.set(B, A);
            return this._valueMap.set(B, G), G
        }
        set(A, Q, B) {
            if (B ??= this._hash(A), !this._keyMap.has(B)) this._keyMap.set(B, A);
            this._valueMap.set(B, Q)
        }
        has(A, Q) {
            return Q ??= this._hash(A), this._valueMap.has(Q)
        }* keys() {
            let A = this._keyMap.entries(),
                Q = A.next();
            while (Q.done !== !0) yield [Q.value[1], Q.value[0]], Q = A.next()
        }* entries() {
            let A = this._valueMap.entries(),
                Q = A.next();
            while (Q.done !== !0) yield [this._keyMap.get(Q.value[0]), Q.value[1], Q.value[0]], Q = A.next()
        }
        get size() {
            return this._valueMap.size
        }
    }
    UI2.HashMap = mJ0;
    class $I2 extends mJ0 {
        constructor() {
            super(xK5.hashAttributes)
        }
    }
    UI2.AttributeHashMap = $I2
});
