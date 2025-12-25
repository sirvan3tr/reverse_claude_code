var Pn1 = O(() => {
    hg();
    xC();
    Rn1();
    R0A();
    A11();
    xC();
    yC = class yC {
        constructor(A, Q, B) {
            this.iterator = A, lLA.set(this, void 0), this.controller = Q, M2(this, lLA, B, "f")
        }
        static fromSSEResponse(A, Q, B) {
            let G = !1,
                Z = B ? uH(B) : console;
            async function* Y() {
                if (G) throw new U2("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");
                G = !0;
                let J = !1;
                try {
                    for await (let X of H63(A, Q)) {
                        if (X.event === "completion") try {
                            yield JSON.parse(X.data)
                        } catch (I) {
                            throw Z.error("Could not parse message into JSON:", X.data), Z.error("From chunk:", X.raw), I
                        }
                        if (X.event === "message_start" || X.event === "message_delta" || X.event === "message_stop" || X.event === "content_block_start" || X.event === "content_block_delta" || X.event === "content_block_stop") try {
                            yield JSON.parse(X.data)
                        } catch (I) {
                            throw Z.error("Could not parse message into JSON:", X.data), Z.error("From chunk:", X.raw), I
                        }
                        if (X.event === "ping") continue;
                        if (X.event === "error") throw new F9(void 0, sA1(X.data) ?? X.data, void 0, A.headers)
                    }
                    J = !0
                } catch (X) {
                    if (gg(X)) return;
                    throw X
                } finally {
                    if (!J) Q.abort()
                }
            }
            return new yC(Y, Q, B)
        }
        static fromReadableStream(A, Q, B) {
            let G = !1;
            async function* Z() {
                let J = new An,
                    X = dLA(A);
                for await (let I of X) for (let W of J.decode(I)) yield W;
                for (let I of J.flush()) yield I
            }
            async function* Y() {
                if (G) throw new U2("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");
                G = !0;
                let J = !1;
                try {
                    for await (let X of Z()) {
                        if (J) continue;
                        if (X) yield JSON.parse(X)
                    }
                    J = !0
                } catch (X) {
                    if (gg(X)) return;
                    throw X
                } finally {
                    if (!J) Q.abort()
                }
            }
            return new yC(Y, Q, B)
        } [(lLA = new WeakMap, Symbol.asyncIterator)]() {
            return this.iterator()
        }
        tee() {
            let A = [],
                Q = [],
                B = this.iterator(),
                G = (Z) => {
                    return {
                        next: () => {
                            if (Z.length === 0) {
                                let Y = B.next();
                                A.push(Y), Q.push(Y)
                            }
                            return Z.shift()
                        }
                    }
                };
            return [new yC(() => G(A), this.controller, p0(this, lLA, "f")), new yC(() => G(Q), this.controller, p0(this, lLA, "f"))]
        }
        toReadableStream() {
            let A = this,
                Q;
            return On1({
                async start() {
                    Q = A[Symbol.asyncIterator]()
                },
                async pull(B) {
                    try {
                        let {
                            value: G,
                            done: Z
                        } = await Q.next();
                        if (Z) return B.close();
                        let Y = pLA(JSON.stringify(G) + `
`);
                        B.enqueue(Y)
                    } catch (G) {
                        B.error(G)
                    }
                },
                async cancel() {
                    await Q.return?.()
                }
            })
        }
    }
});
