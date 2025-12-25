var GlQ = U((R1G, BlQ) => {
    var {
        WebsocketFrameSend: DH8
    } = roA(), {
        opcodes: tcQ,
        sendHints: KZA
    } = Y1A(), FH8 = af1(), ecQ = Buffer[Symbol.species];
    class QlQ {
        #A = new FH8;
        #Q = !1;
        #B;
        constructor(A) {
            this.#B = A
        }
        add(A, Q, B) {
            if (B !== KZA.blob) {
                let Z = AlQ(A, B);
                if (!this.#Q) this.#B.write(Z, Q);
                else {
                    let Y = {
                        promise: null,
                        callback: Q,
                        frame: Z
                    };
                    this.#A.push(Y)
                }
                return
            }
            let G = {
                promise: A.arrayBuffer().then((Z) => {
                    G.promise = null, G.frame = AlQ(Z, B)
                }),
                callback: Q,
                frame: null
            };
            if (this.#A.push(G), !this.#Q) this.#Z()
        }
        async #Z() {
            this.#Q = !0;
            let A = this.#A;
            while (!A.isEmpty()) {
                let Q = A.shift();
                if (Q.promise !== null) await Q.promise;
                this.#B.write(Q.frame, Q.callback), Q.callback = Q.frame = null
            }
            this.#Q = !1
        }
    }

    function AlQ(A, Q) {
        return new DH8(EH8(A, Q)).createFrame(Q === KZA.string ? tcQ.TEXT : tcQ.BINARY)
    }

    function EH8(A, Q) {
        switch (Q) {
            case KZA.string:
                return Buffer.from(A);
            case KZA.arrayBuffer:
            case KZA.blob:
                return new ecQ(A);
            case KZA.typedArray:
                return new ecQ(A.buffer, A.byteOffset, A.byteLength)
        }
    }
    BlQ.exports = {
        SendQueue: QlQ
    }
});
