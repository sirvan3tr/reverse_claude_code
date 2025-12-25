var ZMA = O(() => {
    GxB = class GxB {
        constructor(A) {
            if (this._headersMap = new Map, A)
                for (let Q of Object.keys(A)) this.set(Q, A[Q])
        }
        set(A, Q) {
            this._headersMap.set(cQ1(A), {
                name: A,
                value: String(Q).trim()
            })
        }
        get(A) {
            var Q;
            return (Q = this._headersMap.get(cQ1(A))) === null || Q === void 0 ? void 0 : Q.value
        }
        has(A) {
            return this._headersMap.has(cQ1(A))
        }
        delete(A) {
            this._headersMap.delete(cQ1(A))
        }
        toJSON(A = {}) {
            let Q = {};
            if (A.preserveCase)
                for (let B of this._headersMap.values()) Q[B.name] = B.value;
            else
                for (let [B, G] of this._headersMap) Q[B] = G.value;
            return Q
        }
        toString() {
            return JSON.stringify(this.toJSON({
                preserveCase: !0
            }))
        } [Symbol.iterator]() {
            return tC3(this._headersMap)
        }
    }
});
