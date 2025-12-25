var ANB = U((NwG, eqB) => {
    var {
        defineProperty: H01,
        getOwnPropertyDescriptor: gG3,
        getOwnPropertyNames: uG3
    } = Object, mG3 = Object.prototype.hasOwnProperty, aqB = (A, Q) => H01(A, "name", {
        value: Q,
        configurable: !0
    }), dG3 = (A, Q) => {
        for (var B in Q) H01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, pG3 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of uG3(Q))
                if (!mG3.call(A, Z) && Z !== B) H01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = gG3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, cG3 = (A) => pG3(H01({}, "__esModule", {
        value: !0
    }), A), oqB = {};
    dG3(oqB, {
        fromHex: () => sqB,
        toHex: () => tqB
    });
    eqB.exports = cG3(oqB);
    var rqB = {},
        Vo1 = {};
    for (let A = 0; A < 256; A++) {
        let Q = A.toString(16).toLowerCase();
        if (Q.length === 1) Q = `0${Q}`;
        rqB[A] = Q, Vo1[Q] = A
    }

    function sqB(A) {
        if (A.length % 2 !== 0) throw Error("Hex encoded strings must have an even number length");
        let Q = new Uint8Array(A.length / 2);
        for (let B = 0; B < A.length; B += 2) {
            let G = A.slice(B, B + 2).toLowerCase();
            if (G in Vo1) Q[B / 2] = Vo1[G];
            else throw Error(`Cannot decode unrecognized sequence ${G} as hexadecimal`)
        }
        return Q
    }
    aqB(sqB, "fromHex");

    function tqB(A) {
        let Q = "";
        for (let B = 0; B < A.byteLength; B++) Q += rqB[A[B]];
        return Q
    }
    aqB(tqB, "toHex")
});
