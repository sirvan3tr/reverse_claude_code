var ywB = U((JwG, xwB) => {
    var {
        defineProperty: B01,
        getOwnPropertyDescriptor: N73,
        getOwnPropertyNames: L73
    } = Object, O73 = Object.prototype.hasOwnProperty, _wB = (A, Q) => B01(A, "name", {
        value: Q,
        configurable: !0
    }), M73 = (A, Q) => {
        for (var B in Q) B01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, R73 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of L73(Q))
                if (!O73.call(A, Z) && Z !== B) B01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = N73(Q, Z)) || G.enumerable
                })
        }
        return A
    }, _73 = (A) => R73(B01({}, "__esModule", {
        value: !0
    }), A), jwB = {};
    M73(jwB, {
        fromHex: () => PwB,
        toHex: () => SwB
    });
    xwB.exports = _73(jwB);
    var TwB = {},
        ta1 = {};
    for (let A = 0; A < 256; A++) {
        let Q = A.toString(16).toLowerCase();
        if (Q.length === 1) Q = `0${Q}`;
        TwB[A] = Q, ta1[Q] = A
    }

    function PwB(A) {
        if (A.length % 2 !== 0) throw Error("Hex encoded strings must have an even number length");
        let Q = new Uint8Array(A.length / 2);
        for (let B = 0; B < A.length; B += 2) {
            let G = A.slice(B, B + 2).toLowerCase();
            if (G in ta1) Q[B / 2] = ta1[G];
            else throw Error(`Cannot decode unrecognized sequence ${G} as hexadecimal`)
        }
        return Q
    }
    _wB(PwB, "fromHex");

    function SwB(A) {
        let Q = "";
        for (let B = 0; B < A.byteLength; B++) Q += TwB[A[B]];
        return Q
    }
    _wB(SwB, "toHex")
});
