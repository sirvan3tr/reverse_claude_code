var VB4 = function*(A, Q) {
        let B = A.byteLength;
        if (!Q || B < Q) {
            yield A;
            return
        }
        let G = 0,
            Z;
        while (G < B) Z = G + Q, yield A.slice(G, Z), G = Z
    },
    HB4 = async function*(A, Q) {
        for await (let B of DB4(A)) yield* VB4(B, Q)
    }, DB4 = async function*(A) {
        if (A[Symbol.asyncIterator]) {
            yield* A;
            return
        }
        let Q = A.getReader();
        try {
            for (;;) {
                let {
                    done: B,
                    value: G
                } = await Q.read();
                if (B) break;
                yield G
            }
        } finally {
            await Q.cancel()
        }
    }, lw1 = (A, Q, B, G) => {
        let Z = HB4(A, Q),
            Y = 0,
            J, X = (I) => {
                if (!J) J = !0, G && G(I)
            };
        return new ReadableStream({
            async pull(I) {
                try {
                    let {
                        done: W,
                        value: K
                    } = await Z.next();
                    if (W) {
                        X(), I.close();
                        return
                    }
                    let V = K.byteLength;
                    if (B) {
                        let H = Y += V;
                        B(H)
                    }
                    I.enqueue(new Uint8Array(K))
                } catch (W) {
                    throw X(W), W
                }
            },
            cancel(I) {
                return X(I), Z.return()
            }
        }, {
            highWaterMark: 2
        })
    };
