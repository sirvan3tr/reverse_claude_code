var $52 = U((C52) => {
    Object.defineProperty(C52, "__esModule", {
        value: !0
    });
    var D52 = LA("util"),
        Mm = G71();
    class Z71 extends Mm.AbstractMessageBuffer {
        constructor(A = "utf-8") {
            super(A)
        }
        emptyBuffer() {
            return Z71.emptyBuffer
        }
        fromString(A, Q) {
            return Buffer.from(A, Q)
        }
        toString(A, Q) {
            if (A instanceof Buffer) return A.toString(Q);
            else return new D52.TextDecoder(Q).decode(A)
        }
        asNative(A, Q) {
            if (Q === void 0) return A instanceof Buffer ? A : Buffer.from(A);
            else return A instanceof Buffer ? A.slice(0, Q) : Buffer.from(A, 0, Q)
        }
        allocNative(A) {
            return Buffer.allocUnsafe(A)
        }
    }
    Z71.emptyBuffer = Buffer.allocUnsafe(0);
    class F52 {
        constructor(A) {
            this.stream = A
        }
        onClose(A) {
            return this.stream.on("close", A), Mm.Disposable.create(() => this.stream.off("close", A))
        }
        onError(A) {
            return this.stream.on("error", A), Mm.Disposable.create(() => this.stream.off("error", A))
        }
        onEnd(A) {
            return this.stream.on("end", A), Mm.Disposable.create(() => this.stream.off("end", A))
        }
        onData(A) {
            return this.stream.on("data", A), Mm.Disposable.create(() => this.stream.off("data", A))
        }
    }
    class E52 {
        constructor(A) {
            this.stream = A
        }
        onClose(A) {
            return this.stream.on("close", A), Mm.Disposable.create(() => this.stream.off("close", A))
        }
        onError(A) {
            return this.stream.on("error", A), Mm.Disposable.create(() => this.stream.off("error", A))
        }
        onEnd(A) {
            return this.stream.on("end", A), Mm.Disposable.create(() => this.stream.off("end", A))
        }
        write(A, Q) {
            return new Promise((B, G) => {
                let Z = (Y) => {
                    if (Y === void 0 || Y === null) B();
                    else G(Y)
                };
                if (typeof A === "string") this.stream.write(A, Q, Z);
                else this.stream.write(A, Z)
            })
        }
        end() {
            this.stream.end()
        }
    }
    var z52 = Object.freeze({
        messageBuffer: Object.freeze({
            create: (A) => new Z71(A)
        }),
        applicationJson: Object.freeze({
            encoder: Object.freeze({
                name: "application/json",
                encode: (A, Q) => {
                    try {
                        return Promise.resolve(Buffer.from(JSON.stringify(A, void 0, 0), Q.charset))
                    } catch (B) {
                        return Promise.reject(B)
                    }
                }
            }),
            decoder: Object.freeze({
                name: "application/json",
                decode: (A, Q) => {
                    try {
                        if (A instanceof Buffer) return Promise.resolve(JSON.parse(A.toString(Q.charset)));
                        else return Promise.resolve(JSON.parse(new D52.TextDecoder(Q.charset).decode(A)))
                    } catch (B) {
                        return Promise.reject(B)
                    }
                }
            })
        }),
        stream: Object.freeze({
            asReadableStream: (A) => new F52(A),
            asWritableStream: (A) => new E52(A)
        }),
        console,
        timer: Object.freeze({
            setTimeout(A, Q, ...B) {
                let G = setTimeout(A, Q, ...B);
                return {
                    dispose: () => clearTimeout(G)
                }
            },
            setImmediate(A, ...Q) {
                let B = setImmediate(A, ...Q);
                return {
                    dispose: () => clearImmediate(B)
                }
            },
            setInterval(A, Q, ...B) {
                let G = setInterval(A, Q, ...B);
                return {
                    dispose: () => clearInterval(G)
                }
            }
        })
    });

    function uZ0() {
        return z52
    }(function(A) {
        function Q() {
            Mm.RAL.install(z52)
        }
        A.install = Q
    })(uZ0 || (uZ0 = {}));
    C52.default = uZ0
});
