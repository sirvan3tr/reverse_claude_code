var c4Q = U((p4Q) => {
    Object.defineProperty(p4Q, "__esModule", {
        value: !0
    });
    class d4Q {
        constructor(A) {
            this._maxSize = A, this._cache = new Map
        }
        get size() {
            return this._cache.size
        }
        get(A) {
            let Q = this._cache.get(A);
            if (Q === void 0) return;
            return this._cache.delete(A), this._cache.set(A, Q), Q
        }
        set(A, Q) {
            if (this._cache.size >= this._maxSize) this._cache.delete(this._cache.keys().next().value);
            this._cache.set(A, Q)
        }
        remove(A) {
            let Q = this._cache.get(A);
            if (Q) this._cache.delete(A);
            return Q
        }
        clear() {
            this._cache.clear()
        }
        keys() {
            return Array.from(this._cache.keys())
        }
        values() {
            let A = [];
            return this._cache.forEach((Q) => A.push(Q)), A
        }
    }
    p4Q.LRUMap = d4Q
});
