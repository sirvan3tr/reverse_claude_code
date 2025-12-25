var vDQ = U((yDQ) => {
    Object.defineProperty(yDQ, "__esModule", {
        value: !0
    });
    yDQ.splitStream = fm4;
    var SDQ = LA("stream"),
        bm4 = PDQ(),
        xDQ = Zl();
    async function fm4(A) {
        if ((0, xDQ.isReadableStream)(A) || (0, xDQ.isBlob)(A)) return (0, bm4.splitStream)(A);
        let Q = new SDQ.PassThrough,
            B = new SDQ.PassThrough;
        return A.pipe(Q), A.pipe(B), [Q, B]
    }
});
