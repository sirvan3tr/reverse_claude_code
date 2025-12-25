var qNB = U((OwG, wNB) => {
    var {
        defineProperty: E01,
        getOwnPropertyDescriptor: FZ3,
        getOwnPropertyNames: EZ3
    } = Object, zZ3 = Object.prototype.hasOwnProperty, SJA = (A, Q) => E01(A, "name", {
        value: Q,
        configurable: !0
    }), CZ3 = (A, Q) => {
        for (var B in Q) E01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, $Z3 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of EZ3(Q))
                if (!zZ3.call(A, Z) && Z !== B) E01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = FZ3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, UZ3 = (A) => $Z3(E01({}, "__esModule", {
        value: !0
    }), A), ENB = {};
    CZ3(ENB, {
        EventStreamMarshaller: () => UNB,
        eventStreamSerdeProvider: () => wZ3
    });
    wNB.exports = UZ3(ENB);
    var NOA = FNB();

    function zNB(A) {
        let Q = 0,
            B = 0,
            G = null,
            Z = null,
            Y = SJA((X) => {
                if (typeof X !== "number") throw Error("Attempted to allocate an event message where size was not a number: " + X);
                Q = X, B = 4, G = new Uint8Array(X), new DataView(G.buffer).setUint32(0, X, !1)
            }, "allocateMessage"),
            J = SJA(async function*() {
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
            }, "iterator");
        return {
            [Symbol.asyncIterator]: J
        }
    }
    SJA(zNB, "getChunkedStream");

    function CNB(A, Q) {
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
    SJA(CNB, "getMessageUnmarshaller");
    var $NB = class {
        constructor({
            utf8Encoder: Q,
            utf8Decoder: B
        }) {
            this.eventStreamCodec = new NOA.EventStreamCodec(Q, B), this.utfEncoder = Q
        }
        deserialize(Q, B) {
            let G = zNB(Q);
            return new NOA.SmithyMessageDecoderStream({
                messageStream: new NOA.MessageDecoderStream({
                    inputStream: G,
                    decoder: this.eventStreamCodec
                }),
                deserializer: CNB(B, this.utfEncoder)
            })
        }
        serialize(Q, B) {
            return new NOA.MessageEncoderStream({
                messageStream: new NOA.SmithyMessageEncoderStream({
                    inputStream: Q,
                    serializer: B
                }),
                encoder: this.eventStreamCodec,
                includeEndFrame: !0
            })
        }
    };
    SJA($NB, "EventStreamMarshaller");
    var UNB = $NB,
        wZ3 = SJA((A) => new UNB(A), "eventStreamSerdeProvider")
});
