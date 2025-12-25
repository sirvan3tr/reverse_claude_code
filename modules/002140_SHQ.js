var SHQ = U((PHQ) => {
    Object.defineProperty(PHQ, "__esModule", {
        value: !0
    });
    PHQ.createBufferedReadable = Sg4;
    var Tg4 = LA("node:stream"),
        THQ = qR1(),
        Lh = jHQ(),
        Pg4 = Zl();

    function Sg4(A, Q, B) {
        if ((0, Pg4.isReadableStream)(A)) return (0, Lh.createBufferedReadableStream)(A, Q, B);
        let G = new Tg4.Readable({
                read() {}
            }),
            Z = !1,
            Y = 0,
            J = ["", new THQ.ByteArrayCollector((I) => new Uint8Array(I)), new THQ.ByteArrayCollector((I) => Buffer.from(new Uint8Array(I)))],
            X = -1;
        return A.on("data", (I) => {
            let W = (0, Lh.modeOf)(I, !0);
            if (X !== W) {
                if (X >= 0) G.push((0, Lh.flush)(J, X));
                X = W
            }
            if (X === -1) {
                G.push(I);
                return
            }
            let K = (0, Lh.sizeOf)(I);
            Y += K;
            let V = (0, Lh.sizeOf)(J[X]);
            if (K >= Q && V === 0) G.push(I);
            else {
                let H = (0, Lh.merge)(J, X, I);
                if (!Z && Y > Q * 2) Z = !0, B?.warn(`@smithy/util-stream - stream chunk size ${K} is below threshold of ${Q}, automatically buffering.`);
                if (H >= Q) G.push((0, Lh.flush)(J, X))
            }
        }), A.on("end", () => {
            if (X !== -1) {
                let I = (0, Lh.flush)(J, X);
                if ((0, Lh.sizeOf)(I) > 0) G.push(I)
            }
            G.push(null)
        }), G
    }
});
