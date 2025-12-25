var CHQ = U((EHQ) => {
    Object.defineProperty(EHQ, "__esModule", {
        value: !0
    });
    EHQ.createChecksumStream = void 0;
    var Fg4 = F7A(),
        Eg4 = Zl(),
        zg4 = FHQ(),
        Cg4 = ({
            expectedChecksum: A,
            checksum: Q,
            source: B,
            checksumSourceLocation: G,
            base64Encoder: Z
        }) => {
            if (!(0, Eg4.isReadableStream)(B)) throw Error(`@smithy/util-stream: unsupported source type ${B?.constructor?.name??B} in ChecksumStream.`);
            let Y = Z ?? Fg4.toBase64;
            if (typeof TransformStream !== "function") throw Error("@smithy/util-stream: unable to instantiate ChecksumStream because API unavailable: ReadableStream/TransformStream.");
            let J = new TransformStream({
                start() {},
                async transform(I, W) {
                    Q.update(I), W.enqueue(I)
                },
                async flush(I) {
                    let W = await Q.digest(),
                        K = Y(W);
                    if (A !== K) {
                        let V = Error(`Checksum mismatch: expected "${A}" but received "${K}" in response header "${G}".`);
                        I.error(V)
                    } else I.terminate()
                }
            });
            B.pipeThrough(J);
            let X = J.readable;
            return Object.setPrototypeOf(X, zg4.ChecksumStream.prototype), X
        };
    EHQ.createChecksumStream = Cg4
});
