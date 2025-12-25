var buQ = U((SAG, kuQ) => {
    var vJ8 = VwA(),
        kJ8 = FoA();
    class vuQ extends vJ8 {
        #A = null;
        #Q = null;
        constructor(A, Q = {}) {
            super(Q);
            this.#A = A, this.#Q = Q
        }
        dispatch(A, Q) {
            let B = new kJ8({
                ...A,
                retryOptions: this.#Q
            }, {
                dispatch: this.#A.dispatch.bind(this.#A),
                handler: Q
            });
            return this.#A.dispatch(A, B)
        }
        close() {
            return this.#A.close()
        }
        destroy() {
            return this.#A.destroy()
        }
    }
    kuQ.exports = vuQ
});
