var ZS2 = U((BS2) => {
    Object.defineProperty(BS2, "__esModule", {
        value: !0
    });
    BS2.ono = void 0;
    var P9A = $D0(),
        _v5 = Kb;
    BS2.ono = _v5;
    Kb.error = new P9A.Ono(Error);
    Kb.eval = new P9A.Ono(EvalError);
    Kb.range = new P9A.Ono(RangeError);
    Kb.reference = new P9A.Ono(ReferenceError);
    Kb.syntax = new P9A.Ono(SyntaxError);
    Kb.type = new P9A.Ono(TypeError);
    Kb.uri = new P9A.Ono(URIError);
    var jv5 = Kb;

    function Kb(...A) {
        let Q = A[0];
        if (typeof Q === "object" && typeof Q.name === "string") {
            for (let B of Object.values(jv5))
                if (typeof B === "function" && B.name === "ono") {
                    let G = B[Symbol.species];
                    if (G && G !== Error && (Q instanceof G || Q.name === G.name)) return B.apply(void 0, A)
                }
        }
        return Kb.error.apply(void 0, A)
    }
});
