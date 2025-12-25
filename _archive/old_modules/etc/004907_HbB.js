var HbB = U((KbB) => {
    Object.defineProperty(KbB, "__esModule", {
        value: !0
    });
    KbB.default = void 0;
    var fq3 = WbB(X10()),
        hq3 = WbB(xRA());

    function WbB(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function gq3(A, Q, B) {
        A = A || {};
        let G = A.random || (A.rng || fq3.default)();
        if (G[6] = G[6] & 15 | 64, G[8] = G[8] & 63 | 128, Q) {
            B = B || 0;
            for (let Z = 0; Z < 16; ++Z) Q[B + Z] = G[Z];
            return Q
        }
        return (0, hq3.default)(G)
    }
    var uq3 = gq3;
    KbB.default = uq3
});
