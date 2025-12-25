var eNB = U((sNB) => {
    Object.defineProperty(sNB, "__esModule", {
        value: !0
    });
    sNB.getAwsChunkedEncodingStream = void 0;
    var IY3 = LA("stream"),
        WY3 = (A, Q) => {
            let {
                base64Encoder: B,
                bodyLengthChecker: G,
                checksumAlgorithmFn: Z,
                checksumLocationName: Y,
                streamHasher: J
            } = Q, X = B !== void 0 && Z !== void 0 && Y !== void 0 && J !== void 0, I = X ? J(Z, A) : void 0, W = new IY3.Readable({
                read: () => {}
            });
            return A.on("data", (K) => {
                let V = G(K) || 0;
                W.push(`${V.toString(16)}\r
`), W.push(K), W.push(`\r
`)
            }), A.on("end", async () => {
                if (W.push(`0\r
`), X) {
                    let K = B(await I);
                    W.push(`${Y}:${K}\r
`), W.push(`\r
`)
                }
                W.push(null)
            }), W
        };
    sNB.getAwsChunkedEncodingStream = WY3
});
