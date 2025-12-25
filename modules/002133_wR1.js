var wR1 = U((XHQ) => {
    Object.defineProperty(XHQ, "__esModule", {
        value: !0
    });
    XHQ.ChecksumStream = void 0;
    var Ig4 = F7A(),
        Wg4 = LA("stream");
    class JHQ extends Wg4.Duplex {
        expectedChecksum;
        checksumSourceLocation;
        checksum;
        source;
        base64Encoder;
        constructor({
            expectedChecksum: A,
            checksum: Q,
            source: B,
            checksumSourceLocation: G,
            base64Encoder: Z
        }) {
            super();
            if (typeof B.pipe === "function") this.source = B;
            else throw Error(`@smithy/util-stream: unsupported source type ${B?.constructor?.name??B} in ChecksumStream.`);
            this.base64Encoder = Z ?? Ig4.toBase64, this.expectedChecksum = A, this.checksum = Q, this.checksumSourceLocation = G, this.source.pipe(this)
        }
        _read(A) {}
        _write(A, Q, B) {
            try {
                this.checksum.update(A), this.push(A)
            } catch (G) {
                return B(G)
            }
            return B()
        }
        async _final(A) {
            try {
                let Q = await this.checksum.digest(),
                    B = this.base64Encoder(Q);
                if (this.expectedChecksum !== B) return A(Error(`Checksum mismatch: expected "${this.expectedChecksum}" but received "${B}" in response header "${this.checksumSourceLocation}".`))
            } catch (Q) {
                return A(Q)
            }
            return this.push(null), A()
        }
    }
    XHQ.ChecksumStream = JHQ
});
