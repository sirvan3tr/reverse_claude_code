var Qv = void 0,
    ap1, AtA, op1, wg, wi, No8 = 1,
    xM = null,
    lp1 = 3,
    rp1 = !1,
    DNA = !1,
    FNA = !1,
    tp1 = !1,
    BJB, GJB, QJB, tZA = !1,
    ENA = -1,
    Lo8 = 5,
    ZJB = -1,
    sZA, BtA, sp1, Qc1 = 5,
    Bc1 = 1,
    ZtA = 3,
    Gc1 = 2,
    Zc1 = function(A) {
        A.callback = null
    },
    Yc1 = function() {
        tp1 = !0
    },
    YtA = function(A, Q, B) {
        var G = Qv();
        switch (typeof B === "object" && B !== null ? (B = B.delay, B = typeof B === "number" && 0 < B ? G + B : G) : B = G, A) {
            case 1:
                var Z = -1;
                break;
            case 2:
                Z = 250;
                break;
            case 5:
                Z = 1073741823;
                break;
            case 4:
                Z = 1e4;
                break;
            default:
                Z = 5000
        }
        return Z = B + Z, A = {
            id: No8++,
            callback: Q,
            priorityLevel: A,
            startTime: B,
            expirationTime: Z,
            sortIndex: -1
        }, B > G ? (A.sortIndex = B, np1(wi, A), Av(wg) === null && A === Av(wi) && (FNA ? (GJB(ENA), ENA = -1) : FNA = !0, Ac1(ep1, B - G))) : (A.sortIndex = Z, np1(wg, A), DNA || rp1 || (DNA = !0, tZA || (tZA = !0, sZA()))), A
    },
    Jc1;
