var eeQ = U((seQ) => {
    Object.defineProperty(seQ, "__esModule", {
        value: !0
    });
    seQ.BaggageImpl = void 0;
    class gZA {
        constructor(A) {
            this._entries = A ? new Map(A) : new Map
        }
        getEntry(A) {
            let Q = this._entries.get(A);
            if (!Q) return;
            return Object.assign({}, Q)
        }
        getAllEntries() {
            return Array.from(this._entries.entries()).map(([A, Q]) => [A, Q])
        }
        setEntry(A, Q) {
            let B = new gZA(this._entries);
            return B._entries.set(A, Q), B
        }
        removeEntry(A) {
            let Q = new gZA(this._entries);
            return Q._entries.delete(A), Q
        }
        removeEntries(...A) {
            let Q = new gZA(this._entries);
            for (let B of A) Q._entries.delete(B);
            return Q
        }
        clear() {
            return new gZA
        }
    }
    seQ.BaggageImpl = gZA
});
