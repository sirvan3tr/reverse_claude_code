var vh = U((z86) => {
    var SP1 = WqQ(),
        F86 = kG(),
        E86 = LA("buffer"),
        KqQ = LA("crypto");
    class HqQ {
        algorithmIdentifier;
        secret;
        hash;
        constructor(A, Q) {
            this.algorithmIdentifier = A, this.secret = Q, this.reset()
        }
        update(A, Q) {
            this.hash.update(F86.toUint8Array(VqQ(A, Q)))
        }
        digest() {
            return Promise.resolve(this.hash.digest())
        }
        reset() {
            this.hash = this.secret ? KqQ.createHmac(this.algorithmIdentifier, VqQ(this.secret)) : KqQ.createHash(this.algorithmIdentifier)
        }
    }

    function VqQ(A, Q) {
        if (E86.Buffer.isBuffer(A)) return A;
        if (typeof A === "string") return SP1.fromString(A, Q);
        if (ArrayBuffer.isView(A)) return SP1.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength);
        return SP1.fromArrayBuffer(A)
    }
    z86.Hash = HqQ
});
