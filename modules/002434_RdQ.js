var RdQ = U((tAG, MdQ) => {
    var LI8 = N3(),
        {
            InvalidArgumentError: OI8,
            RequestAbortedError: MI8
        } = o7(),
        RI8 = OoA();
    class OdQ extends RI8 {
        #A = 1048576;
        #Q = null;
        #B = !1;
        #Z = !1;
        #G = 0;
        #X = null;
        #Y = null;
        constructor({
            maxSize: A
        }, Q) {
            super(Q);
            if (A != null && (!Number.isFinite(A) || A < 1)) throw new OI8("maxSize must be a number greater than 0");
            this.#A = A ?? this.#A, this.#Y = Q
        }
        onConnect(A) {
            this.#Q = A, this.#Y.onConnect(this.#K.bind(this))
        }
        #K(A) {
            this.#Z = !0, this.#X = A
        }
        onHeaders(A, Q, B, G) {
            let Y = LI8.parseHeaders(Q)["content-length"];
            if (Y != null && Y > this.#A) throw new MI8(`Response size (${Y}) larger than maxSize (${this.#A})`);
            if (this.#Z) return !0;
            return this.#Y.onHeaders(A, Q, B, G)
        }
        onError(A) {
            if (this.#B) return;
            A = this.#X ?? A, this.#Y.onError(A)
        }
        onData(A) {
            if (this.#G = this.#G + A.length, this.#G >= this.#A)
                if (this.#B = !0, this.#Z) this.#Y.onError(this.#X);
                else this.#Y.onComplete([]);
            return !0
        }
        onComplete(A) {
            if (this.#B) return;
            if (this.#Z) {
                this.#Y.onError(this.reason);
                return
            }
            this.#Y.onComplete(A)
        }
    }

    function _I8({
        maxSize: A
    } = {
        maxSize: 1048576
    }) {
        return (Q) => {
            return function(G, Z) {
                let {
                    dumpMaxSize: Y = A
                } = G, J = new OdQ({
                    maxSize: Y
                }, Z);
                return Q(G, J)
            }
        }
    }
    MdQ.exports = _I8
});
