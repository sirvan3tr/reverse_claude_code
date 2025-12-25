var akB = U((ikB) => {
    Object.defineProperty(ikB, "__esModule", {
        value: !0
    });
    ikB.default = void 0;
    var Eq3 = lkB(X10()),
        zq3 = lkB(xRA());

    function lkB(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var ckB, I10, W10 = 0,
        K10 = 0;

    function Cq3(A, Q, B) {
        let G = Q && B || 0,
            Z = Q || Array(16);
        A = A || {};
        let Y = A.node || ckB,
            J = A.clockseq !== void 0 ? A.clockseq : I10;
        if (Y == null || J == null) {
            let H = A.random || (A.rng || Eq3.default)();
            if (Y == null) Y = ckB = [H[0] | 1, H[1], H[2], H[3], H[4], H[5]];
            if (J == null) J = I10 = (H[6] << 8 | H[7]) & 16383
        }
        let X = A.msecs !== void 0 ? A.msecs : Date.now(),
            I = A.nsecs !== void 0 ? A.nsecs : K10 + 1,
            W = X - W10 + (I - K10) / 1e4;
        if (W < 0 && A.clockseq === void 0) J = J + 1 & 16383;
        if ((W < 0 || X > W10) && A.nsecs === void 0) I = 0;
        if (I >= 1e4) throw Error("uuid.v1(): Can't create more than 10M uuids/sec");
        W10 = X, K10 = I, I10 = J, X += 12219292800000;
        let K = ((X & 268435455) * 1e4 + I) % 4294967296;
        Z[G++] = K >>> 24 & 255, Z[G++] = K >>> 16 & 255, Z[G++] = K >>> 8 & 255, Z[G++] = K & 255;
        let V = X / 4294967296 * 1e4 & 268435455;
        Z[G++] = V >>> 8 & 255, Z[G++] = V & 255, Z[G++] = V >>> 24 & 15 | 16, Z[G++] = V >>> 16 & 255, Z[G++] = J >>> 8 | 128, Z[G++] = J & 255;
        for (let H = 0; H < 6; ++H) Z[G + H] = Y[H];
        return Q || (0, zq3.default)(Z)
    }
    var $q3 = Cq3;
    ikB.default = $q3
});
