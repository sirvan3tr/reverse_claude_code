var gxQ = U((ca6) => {
    var ma6 = bxQ(),
        fxQ = (A) => ({
            [Symbol.asyncIterator]: async function*() {
                let Q = A.getReader();
                try {
                    while (!0) {
                        let {
                            done: B,
                            value: G
                        } = await Q.read();
                        if (B) return;
                        yield G
                    }
                } finally {
                    Q.releaseLock()
                }
            }
        }),
        hxQ = (A) => {
            let Q = A[Symbol.asyncIterator]();
            return new ReadableStream({
                async pull(B) {
                    let {
                        done: G,
                        value: Z
                    } = await Q.next();
                    if (G) return B.close();
                    B.enqueue(Z)
                }
            })
        };
    class Ok1 {
        universalMarshaller;
        constructor({
            utf8Encoder: A,
            utf8Decoder: Q
        }) {
            this.universalMarshaller = new ma6.EventStreamMarshaller({
                utf8Decoder: Q,
                utf8Encoder: A
            })
        }
        deserialize(A, Q) {
            let B = da6(A) ? fxQ(A) : A;
            return this.universalMarshaller.deserialize(B, Q)
        }
        serialize(A, Q) {
            let B = this.universalMarshaller.serialize(A, Q);
            return typeof ReadableStream === "function" ? hxQ(B) : B
        }
    }
    var da6 = (A) => typeof ReadableStream === "function" && A instanceof ReadableStream,
        pa6 = (A) => new Ok1(A);
    ca6.EventStreamMarshaller = Ok1;
    ca6.eventStreamSerdeProvider = pa6;
    ca6.iterableToReadableStream = hxQ;
    ca6.readableStreamtoIterable = fxQ
});
