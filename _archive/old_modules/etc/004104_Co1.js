var Co1 = U((TwG, $01) => {
    var {
        defineProperty: gNB,
        getOwnPropertyDescriptor: cZ3,
        getOwnPropertyNames: lZ3
    } = Object, iZ3 = Object.prototype.hasOwnProperty, Eo1 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of lZ3(Q))
                if (!iZ3.call(A, Z) && Z !== B) gNB(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = cZ3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, uNB = (A, Q, B) => (Eo1(A, Q, "default"), B && Eo1(B, Q, "default")), nZ3 = (A) => Eo1(gNB({}, "__esModule", {
        value: !0
    }), A), zo1 = {};
    $01.exports = nZ3(zo1);
    uNB(zo1, PNB(), $01.exports);
    uNB(zo1, hNB(), $01.exports)
});
