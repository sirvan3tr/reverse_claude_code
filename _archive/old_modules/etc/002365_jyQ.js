var jyQ = U((Ls6) => {
    var Us6 = _yQ(),
        ws6 = LA("stream");
    async function* qs6(A) {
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
    class ak1 {
        universalMarshaller;
        constructor({
            utf8Encoder: A,
            utf8Decoder: Q
        }) {
            this.universalMarshaller = new Us6.EventStreamMarshaller({
                utf8Decoder: Q,
                utf8Encoder: A
            })
        }
        deserialize(A, Q) {
            let B = typeof A[Symbol.asyncIterator] === "function" ? A : qs6(A);
            return this.universalMarshaller.deserialize(B, Q)
        }
        serialize(A, Q) {
            return ws6.Readable.from(this.universalMarshaller.serialize(A, Q))
        }
    }
    var Ns6 = (A) => new ak1(A);
    Ls6.EventStreamMarshaller = ak1;
    Ls6.eventStreamSerdeProvider = Ns6
});
