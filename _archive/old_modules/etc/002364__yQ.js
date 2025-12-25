var _yQ = U((zs6) => {
    var tUA = iUA();

    function Ds6(A) {
        let Q = 0,
            B = 0,
            G = null,
            Z = null,
            Y = (X) => {
                if (typeof X !== "number") throw Error("Attempted to allocate an event message where size was not a number: " + X);
                Q = X, B = 4, G = new Uint8Array(X), new DataView(G.buffer).setUint32(0, X, !1)
            },
            J = async function*() {
                let X = A[Symbol.asyncIterator]();
                while (!0) {
                    let {
                        value: I,
                        done: W
                    } = await X.next();
                    if (W) {
                        if (!Q) return;
                        else if (Q === B) yield G;
                        else throw Error("Truncated event message received.");
                        return
                    }
                    let K = I.length,
                        V = 0;
                    while (V < K) {
                        if (!G) {
                            let D = K - V;
                            if (!Z) Z = new Uint8Array(4);
                            let F = Math.min(4 - B, D);
                            if (Z.set(I.slice(V, V + F), B), B += F, V += F, B < 4) break;
                            Y(new DataView(Z.buffer).getUint32(0, !1)), Z = null
                        }
                        let H = Math.min(Q - B, K - V);
                        if (G.set(I.slice(V, V + H), B), B += H, V += H, Q && Q === B) yield G, G = null, Q = 0, B = 0
                    }
                }
            };
        return {
            [Symbol.asyncIterator]: J
        }
    }

    function Fs6(A, Q) {
        return async function(B) {
            let {
                value: G
            } = B.headers[":message-type"];
            if (G === "error") {
                let Z = Error(B.headers[":error-message"].value || "UnknownError");
                throw Z.name = B.headers[":error-code"].value, Z
            } else if (G === "exception") {
                let Z = B.headers[":exception-type"].value,
                    Y = {
                        [Z]: B
                    },
                    J = await A(Y);
                if (J.$unknown) {
                    let X = Error(Q(B.body));
                    throw X.name = Z, X
                }
                throw J[Z]
            } else if (G === "event") {
                let Z = {
                        [B.headers[":event-type"].value]: B
                    },
                    Y = await A(Z);
                if (Y.$unknown) return;
                return Y
            } else throw Error(`Unrecognizable event type: ${B.headers[":event-type"].value}`)
        }
    }
    class nk1 {
        eventStreamCodec;
        utfEncoder;
        constructor({
            utf8Encoder: A,
            utf8Decoder: Q
        }) {
            this.eventStreamCodec = new tUA.EventStreamCodec(A, Q), this.utfEncoder = A
        }
        deserialize(A, Q) {
            let B = Ds6(A);
            return new tUA.SmithyMessageDecoderStream({
                messageStream: new tUA.MessageDecoderStream({
                    inputStream: B,
                    decoder: this.eventStreamCodec
                }),
                deserializer: Fs6(Q, this.utfEncoder)
            })
        }
        serialize(A, Q) {
            return new tUA.MessageEncoderStream({
                messageStream: new tUA.SmithyMessageEncoderStream({
                    inputStream: A,
                    serializer: Q
                }),
                encoder: this.eventStreamCodec,
                includeEndFrame: !0
            })
        }
    }
    var Es6 = (A) => new nk1(A);
    zs6.EventStreamMarshaller = nk1;
    zs6.eventStreamSerdeProvider = Es6
});
