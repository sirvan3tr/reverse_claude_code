var OoA = U((oAG, UdQ) => {
    UdQ.exports = class {
        #A;
        constructor(Q) {
            if (typeof Q !== "object" || Q === null) throw TypeError("handler must be an object");
            this.#A = Q
        }
        onConnect(...Q) {
            return this.#A.onConnect?.(...Q)
        }
        onError(...Q) {
            return this.#A.onError?.(...Q)
        }
        onUpgrade(...Q) {
            return this.#A.onUpgrade?.(...Q)
        }
        onResponseStarted(...Q) {
            return this.#A.onResponseStarted?.(...Q)
        }
        onHeaders(...Q) {
            return this.#A.onHeaders?.(...Q)
        }
        onData(...Q) {
            return this.#A.onData?.(...Q)
        }
        onComplete(...Q) {
            return this.#A.onComplete?.(...Q)
        }
        onBodySent(...Q) {
            return this.#A.onBodySent?.(...Q)
        }
    }
});
