var PpA = U((OZQ) => {
    var {
        _optionalChain: GO1
    } = CQ();
    Object.defineProperty(OZQ, "__esModule", {
        value: !0
    });
    var ZL4 = LA("fs"),
        wZQ = G6(),
        qZQ = CQ(),
        TpA = new qZQ.LRUMap(100),
        YL4 = 7,
        NZQ = "ContextLines";

    function JL4(A) {
        return new Promise((Q, B) => {
            ZL4.readFile(A, "utf8", (G, Z) => {
                if (G) B(G);
                else Q(Z)
            })
        })
    }
    var XL4 = (A = {}) => {
            let Q = A.frameContextLines !== void 0 ? A.frameContextLines : YL4;
            return {
                name: NZQ,
                setupOnce() {},
                processEvent(B) {
                    return WL4(B, Q)
                }
            }
        },
        LZQ = wZQ.defineIntegration(XL4),
        IL4 = wZQ.convertIntegrationFnToClass(NZQ, LZQ);
    async function WL4(A, Q) {
        let B = {},
            G = [];
        if (Q > 0 && GO1([A, "access", (Z) => Z.exception, "optionalAccess", (Z) => Z.values]))
            for (let Z of A.exception.values) {
                if (!GO1([Z, "access", (Y) => Y.stacktrace, "optionalAccess", (Y) => Y.frames])) continue;
                for (let Y = Z.stacktrace.frames.length - 1; Y >= 0; Y--) {
                    let J = Z.stacktrace.frames[Y];
                    if (J.filename && !B[J.filename] && !TpA.get(J.filename)) G.push(VL4(J.filename)), B[J.filename] = 1
                }
            }
        if (G.length > 0) await Promise.all(G);
        if (Q > 0 && GO1([A, "access", (Z) => Z.exception, "optionalAccess", (Z) => Z.values])) {
            for (let Z of A.exception.values)
                if (Z.stacktrace && Z.stacktrace.frames) await KL4(Z.stacktrace.frames, Q)
        }
        return A
    }

    function KL4(A, Q) {
        for (let B of A)
            if (B.filename && B.context_line === void 0) {
                let G = TpA.get(B.filename);
                if (G) try {
                    qZQ.addContextToFrame(G, B, Q)
                } catch (Z) {}
            }
    }
    async function VL4(A) {
        let Q = TpA.get(A);
        if (Q === null) return null;
        if (Q !== void 0) return Q;
        let B = null;
        try {
            B = (await JL4(A)).split(`
`)
        } catch (G) {}
        return TpA.set(A, B), B
    }
    OZQ.ContextLines = IL4;
    OZQ.contextLinesIntegration = LZQ
});
