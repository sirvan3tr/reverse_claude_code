var _NB = U((MwG, RNB) => {
    var {
        defineProperty: z01,
        getOwnPropertyDescriptor: qZ3,
        getOwnPropertyNames: NZ3
    } = Object, LZ3 = Object.prototype.hasOwnProperty, Do1 = (A, Q) => z01(A, "name", {
        value: Q,
        configurable: !0
    }), OZ3 = (A, Q) => {
        for (var B in Q) z01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, MZ3 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of NZ3(Q))
                if (!LZ3.call(A, Z) && Z !== B) z01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = qZ3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, RZ3 = (A) => MZ3(z01({}, "__esModule", {
        value: !0
    }), A), NNB = {};
    OZ3(NNB, {
        EventStreamMarshaller: () => MNB,
        eventStreamSerdeProvider: () => TZ3
    });
    RNB.exports = RZ3(NNB);
    var _Z3 = qNB(),
        jZ3 = LA("stream");
    async function* LNB(A) {
        let Q = !1,
            B = !1,
            G = [];
        A.on("error", (Z) => {
            if (!Q) Q = !0;
            if (Z) throw Z
        }), A.on("data", (Z) => {
            G.push(Z)
        }), A.on("end", () => {
            Q = !0
        });
        while (!B) {
            let Z = await new Promise((Y) => setTimeout(() => Y(G.shift()), 0));
            if (Z) yield Z;
            B = Q && G.length === 0
        }
    }
    Do1(LNB, "readabletoIterable");
    var ONB = class {
        constructor({
            utf8Encoder: Q,
            utf8Decoder: B
        }) {
            this.universalMarshaller = new _Z3.EventStreamMarshaller({
                utf8Decoder: B,
                utf8Encoder: Q
            })
        }
        deserialize(Q, B) {
            let G = typeof Q[Symbol.asyncIterator] === "function" ? Q : LNB(Q);
            return this.universalMarshaller.deserialize(G, B)
        }
        serialize(Q, B) {
            return jZ3.Readable.from(this.universalMarshaller.serialize(Q, B))
        }
    };
    Do1(ONB, "EventStreamMarshaller");
    var MNB = ONB,
        TZ3 = Do1((A) => new MNB(A), "eventStreamSerdeProvider")
});
