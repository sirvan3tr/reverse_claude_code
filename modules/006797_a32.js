var a32 = U((i32) => {
    Object.defineProperty(i32, "__esModule", {
        value: !0
    });
    i32.WriteableStreamMessageWriter = i32.AbstractMessageWriter = i32.MessageWriter = void 0;
    var m32 = Do(),
        jPA = XKA(),
        L35 = OZ0(),
        d32 = IKA(),
        O35 = "Content-Length: ",
        p32 = `\r
`,
        c32;
    (function(A) {
        function Q(B) {
            let G = B;
            return G && jPA.func(G.dispose) && jPA.func(G.onClose) && jPA.func(G.onError) && jPA.func(G.write)
        }
        A.is = Q
    })(c32 || (i32.MessageWriter = c32 = {}));
    class PZ0 {
        constructor() {
            this.errorEmitter = new d32.Emitter, this.closeEmitter = new d32.Emitter
        }
        dispose() {
            this.errorEmitter.dispose(), this.closeEmitter.dispose()
        }
        get onError() {
            return this.errorEmitter.event
        }
        fireError(A, Q, B) {
            this.errorEmitter.fire([this.asError(A), Q, B])
        }
        get onClose() {
            return this.closeEmitter.event
        }
        fireClose() {
            this.closeEmitter.fire(void 0)
        }
        asError(A) {
            if (A instanceof Error) return A;
            else return Error(`Writer received error. Reason: ${jPA.string(A.message)?A.message:"unknown"}`)
        }
    }
    i32.AbstractMessageWriter = PZ0;
    var TZ0;
    (function(A) {
        function Q(B) {
            if (B === void 0 || typeof B === "string") return {
                charset: B ?? "utf-8",
                contentTypeEncoder: (0, m32.default)().applicationJson.encoder
            };
            else return {
                charset: B.charset ?? "utf-8",
                contentEncoder: B.contentEncoder,
                contentTypeEncoder: B.contentTypeEncoder ?? (0, m32.default)().applicationJson.encoder
            }
        }
        A.fromOptions = Q
    })(TZ0 || (TZ0 = {}));
    class l32 extends PZ0 {
        constructor(A, Q) {
            super();
            this.writable = A, this.options = TZ0.fromOptions(Q), this.errorCount = 0, this.writeSemaphore = new L35.Semaphore(1), this.writable.onError((B) => this.fireError(B)), this.writable.onClose(() => this.fireClose())
        }
        async write(A) {
            return this.writeSemaphore.lock(async () => {
                return this.options.contentTypeEncoder.encode(A, this.options).then((B) => {
                    if (this.options.contentEncoder !== void 0) return this.options.contentEncoder.encode(B);
                    else return B
                }).then((B) => {
                    let G = [];
                    return G.push(O35, B.byteLength.toString(), p32), G.push(p32), this.doWrite(A, G, B)
                }, (B) => {
                    throw this.fireError(B), B
                })
            })
        }
        async doWrite(A, Q, B) {
            try {
                return await this.writable.write(Q.join(""), "ascii"), this.writable.write(B)
            } catch (G) {
                return this.handleError(G, A), Promise.reject(G)
            }
        }
        handleError(A, Q) {
            this.errorCount++, this.fireError(A, Q, this.errorCount)
        }
        end() {
            this.writable.end()
        }
    }
    i32.WriteableStreamMessageWriter = l32
});
