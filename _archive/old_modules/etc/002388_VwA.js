var VwA = U((ee7, UfQ) => {
    var t38 = LA("node:events");
    class eb1 extends t38 {
        dispatch() {
            throw Error("not implemented")
        }
        close() {
            throw Error("not implemented")
        }
        destroy() {
            throw Error("not implemented")
        }
        compose(...A) {
            let Q = Array.isArray(A[0]) ? A[0] : A,
                B = this.dispatch.bind(this);
            for (let G of Q) {
                if (G == null) continue;
                if (typeof G !== "function") throw TypeError(`invalid interceptor, expected function received ${typeof G}`);
                if (B = G(B), B == null || typeof B !== "function" || B.length !== 2) throw TypeError("invalid interceptor")
            }
            return new $fQ(this, B)
        }
    }
    class $fQ extends eb1 {
        #A = null;
        #Q = null;
        constructor(A, Q) {
            super();
            this.#A = A, this.#Q = Q
        }
        dispatch(...A) {
            this.#Q(...A)
        }
        close(...A) {
            return this.#A.close(...A)
        }
        destroy(...A) {
            return this.#A.destroy(...A)
        }
    }
    UfQ.exports = eb1
});
