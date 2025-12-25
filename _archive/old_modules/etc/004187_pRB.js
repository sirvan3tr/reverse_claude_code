var pRB = U((mRB) => {
    Object.defineProperty(mRB, "__esModule", {
        value: !0
    });
    mRB.default = void 0;
    var aV3 = rV3(yr1()),
        oV3 = hOA();

    function rV3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var uRB, vr1, kr1 = 0,
        br1 = 0;

    function sV3(A, Q, B) {
        let G = Q && B || 0,
            Z = Q || Array(16);
        A = A || {};
        let Y = A.node || uRB,
            J = A.clockseq !== void 0 ? A.clockseq : vr1;
        if (Y == null || J == null) {
            let H = A.random || (A.rng || aV3.default)();
            if (Y == null) Y = uRB = [H[0] | 1, H[1], H[2], H[3], H[4], H[5]];
            if (J == null) J = vr1 = (H[6] << 8 | H[7]) & 16383
        }
        let X = A.msecs !== void 0 ? A.msecs : Date.now(),
            I = A.nsecs !== void 0 ? A.nsecs : br1 + 1,
            W = X - kr1 + (I - br1) / 1e4;
        if (W < 0 && A.clockseq === void 0) J = J + 1 & 16383;
        if ((W < 0 || X > kr1) && A.nsecs === void 0) I = 0;
        if (I >= 1e4) throw Error("uuid.v1(): Can't create more than 10M uuids/sec");
        kr1 = X, br1 = I, vr1 = J, X += 12219292800000;
        let K = ((X & 268435455) * 1e4 + I) % 4294967296;
        Z[G++] = K >>> 24 & 255, Z[G++] = K >>> 16 & 255, Z[G++] = K >>> 8 & 255, Z[G++] = K & 255;
        let V = X / 4294967296 * 1e4 & 268435455;
        Z[G++] = V >>> 8 & 255, Z[G++] = V & 255, Z[G++] = V >>> 24 & 15 | 16, Z[G++] = V >>> 16 & 255, Z[G++] = J >>> 8 | 128, Z[G++] = J & 255;
        for (let H = 0; H < 6; ++H) Z[G + H] = Y[H];
        return Q || (0, oV3.unsafeStringify)(Z)
    }
    var tV3 = sV3;
    mRB.default = tV3
});
