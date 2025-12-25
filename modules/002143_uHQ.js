var uHQ = U((hHQ) => {
    Object.defineProperty(hHQ, "__esModule", {
        value: !0
    });
    hHQ.headStream = void 0;
    var fg4 = LA("stream"),
        hg4 = bHQ(),
        gg4 = Zl(),
        ug4 = (A, Q) => {
            if ((0, gg4.isReadableStream)(A)) return (0, hg4.headStream)(A, Q);
            return new Promise((B, G) => {
                let Z = new fHQ;
                Z.limit = Q, A.pipe(Z), A.on("error", (Y) => {
                    Z.end(), G(Y)
                }), Z.on("error", G), Z.on("finish", function() {
                    let Y = new Uint8Array(Buffer.concat(this.buffers));
                    B(Y)
                })
            })
        };
    hHQ.headStream = ug4;
    class fHQ extends fg4.Writable {
        buffers = [];
        limit = 1 / 0;
        bytesBuffered = 0;
        _write(A, Q, B) {
            if (this.buffers.push(A), this.bytesBuffered += A.byteLength ?? 0, this.bytesBuffered >= this.limit) {
                let G = this.bytesBuffered - this.limit,
                    Z = this.buffers[this.buffers.length - 1];
                this.buffers[this.buffers.length - 1] = Z.subarray(0, Z.byteLength - G), this.emit("finish")
            }
            B()
        }
    }
});
