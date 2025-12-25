var RyQ = U((Vs6) => {
    var Is6 = iUA(),
        inA = LA("stream");
    class OyQ extends inA.Transform {
        priorSignature;
        messageSigner;
        eventStreamCodec;
        systemClockOffsetProvider;
        constructor(A) {
            super({
                autoDestroy: !0,
                readableObjectMode: !0,
                writableObjectMode: !0,
                ...A
            });
            this.priorSignature = A.priorSignature, this.eventStreamCodec = A.eventStreamCodec, this.messageSigner = A.messageSigner, this.systemClockOffsetProvider = A.systemClockOffsetProvider
        }
        async _transform(A, Q, B) {
            try {
                let G = new Date(Date.now() + await this.systemClockOffsetProvider()),
                    Z = {
                        ":date": {
                            type: "timestamp",
                            value: G
                        }
                    },
                    Y = await this.messageSigner.sign({
                        message: {
                            body: A,
                            headers: Z
                        },
                        priorSignature: this.priorSignature
                    }, {
                        signingDate: G
                    });
                this.priorSignature = Y.signature;
                let J = this.eventStreamCodec.encode({
                    headers: {
                        ...Z,
                        ":chunk-signature": {
                            type: "binary",
                            value: Ws6(Y.signature)
                        }
                    },
                    body: A
                });
                return this.push(J), B()
            } catch (G) {
                B(G)
            }
        }
    }

    function Ws6(A) {
        let Q = Buffer.from(A, "hex");
        return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength / Uint8Array.BYTES_PER_ELEMENT)
    }
    class MyQ {
        messageSigner;
        eventStreamCodec;
        systemClockOffsetProvider;
        constructor(A) {
            this.messageSigner = A.messageSigner, this.eventStreamCodec = new Is6.EventStreamCodec(A.utf8Encoder, A.utf8Decoder), this.systemClockOffsetProvider = async () => A.systemClockOffset ?? 0
        }
        async handle(A, Q, B = {}) {
            let G = Q.request,
                {
                    body: Z,
                    query: Y
                } = G;
            if (!(Z instanceof inA.Readable)) throw Error("Eventstream payload must be a Readable stream.");
            let J = Z;
            G.body = new inA.PassThrough({
                objectMode: !0
            });
            let I = G.headers?.authorization?.match(/Signature=([\w]+)$/)?.[1] ?? Y?.["X-Amz-Signature"] ?? "",
                W = new OyQ({
                    priorSignature: I,
                    eventStreamCodec: this.eventStreamCodec,
                    messageSigner: await this.messageSigner(),
                    systemClockOffsetProvider: this.systemClockOffsetProvider
                });
            inA.pipeline(J, W, G.body, (V) => {
                if (V) throw V
            });
            let K;
            try {
                K = await A(Q)
            } catch (V) {
                throw G.body.end(), V
            }
            return K
        }
    }
    var Ks6 = (A) => new MyQ(A);
    Vs6.eventStreamPayloadHandlerProvider = Ks6
});
