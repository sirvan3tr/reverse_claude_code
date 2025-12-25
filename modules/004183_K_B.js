var K_B = U((I_B) => {
    Object.defineProperty(I_B, "__esModule", {
        value: !0
    });
    I_B.default = void 0;
    var J_B = X_B(Y_B()),
        qH3 = X_B(yr1()),
        NH3 = hOA();

    function X_B(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function LH3(A, Q, B) {
        if (J_B.default.randomUUID && !Q && !A) return J_B.default.randomUUID();
        A = A || {};
        let G = A.random || (A.rng || qH3.default)();
        if (G[6] = G[6] & 15 | 64, G[8] = G[8] & 63 | 128, Q) {
            B = B || 0;
            for (let Z = 0; Z < 16; ++Z) Q[B + Z] = G[Z];
            return Q
        }
        return (0, NH3.unsafeStringify)(G)
    }
    var OH3 = LH3;
    I_B.default = OH3
});
