var zOB = O(() => {
    Q11();
    M0A();
    jv();
    JOB();
    POA();
    HOB();
    FOB = l(_NB(), 1), y01 = l(Co1(), 1), EOB = l(ia1(), 1);
    v01 = class v01 extends yC {
        static fromSSEResponse(A, Q, B) {
            let G = !1,
                Z = B ? VOB(B) : console;
            async function* Y() {
                if (!A.body) throw Q.abort(), new U2("Attempted to iterate over a response with no body");
                let X = XOB(A.body),
                    I = YOB(X, LX3());
                for await (let W of I) if (W.chunk && W.chunk.bytes) yield {
                    event: "chunk",
                    data: co1(W.chunk.bytes),
                    raw: []
                };
                else if (W.internalServerException) yield {
                    event: "error",
                    data: "InternalServerException",
                    raw: []
                };
                else if (W.modelStreamErrorException) yield {
                    event: "error",
                    data: "ModelStreamErrorException",
                    raw: []
                };
                else if (W.validationException) yield {
                    event: "error",
                    data: "ValidationException",
                    raw: []
                };
                else if (W.throttlingException) yield {
                    event: "error",
                    data: "ThrottlingException",
                    raw: []
                }
            }
            async function* J() {
                if (G) throw Error("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");
                G = !0;
                let X = !1;
                try {
                    for await (let I of Y()) {
                        if (I.event === "chunk") try {
                            yield JSON.parse(I.data)
                        } catch (W) {
                            throw Z.error("Could not parse message into JSON:", I.data), Z.error("From chunk:", I.raw), W
                        }
                        if (I.event === "error") {
                            let W = I.data,
                                K = IOB(W),
                                V = K ? void 0 : W;
                            throw F9.generate(void 0, K, V, A.headers)
                        }
                    }
                    X = !0
                } catch (I) {
                    if (OX3(I)) return;
                    throw I
                } finally {
                    if (!X) Q.abort()
                }
            }
            return new v01(J, Q)
        }
    }
});
