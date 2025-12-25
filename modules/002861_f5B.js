var f5B = U((k5B) => {
    Object.defineProperty(k5B, "__esModule", {
        value: !0
    });
    k5B.addHrTimes = k5B.isTimeInput = k5B.isTimeInputHrTime = k5B.hrTimeToMicroseconds = k5B.hrTimeToMilliseconds = k5B.hrTimeToNanoseconds = k5B.hrTimeToTimeStamp = k5B.hrTimeDuration = k5B.timeInputToHrTime = k5B.hrTime = k5B.getTimeOrigin = k5B.millisToHrTime = void 0;
    var Yp1 = Zp1(),
        x5B = 9,
        Hl8 = 6,
        Dl8 = Math.pow(10, Hl8),
        PsA = Math.pow(10, x5B);

    function eqA(A) {
        let Q = A / 1000,
            B = Math.trunc(Q),
            G = Math.round(A % 1000 * Dl8);
        return [B, G]
    }
    k5B.millisToHrTime = eqA;

    function Jp1() {
        let A = Yp1.otperformance.timeOrigin;
        if (typeof A !== "number") {
            let Q = Yp1.otperformance;
            A = Q.timing && Q.timing.fetchStart
        }
        return A
    }
    k5B.getTimeOrigin = Jp1;

    function y5B(A) {
        let Q = eqA(Jp1()),
            B = eqA(typeof A === "number" ? A : Yp1.otperformance.now());
        return v5B(Q, B)
    }
    k5B.hrTime = y5B;

    function Fl8(A) {
        if (Xp1(A)) return A;
        else if (typeof A === "number")
            if (A < Jp1()) return y5B(A);
            else return eqA(A);
        else if (A instanceof Date) return eqA(A.getTime());
        else throw TypeError("Invalid input type")
    }
    k5B.timeInputToHrTime = Fl8;

    function El8(A, Q) {
        let B = Q[0] - A[0],
            G = Q[1] - A[1];
        if (G < 0) B -= 1, G += PsA;
        return [B, G]
    }
    k5B.hrTimeDuration = El8;

    function zl8(A) {
        let Q = x5B,
            B = `${"0".repeat(Q)}${A[1]}Z`,
            G = B.substring(B.length - Q - 1);
        return new Date(A[0] * 1000).toISOString().replace("000Z", G)
    }
    k5B.hrTimeToTimeStamp = zl8;

    function Cl8(A) {
        return A[0] * PsA + A[1]
    }
    k5B.hrTimeToNanoseconds = Cl8;

    function $l8(A) {
        return A[0] * 1000 + A[1] / 1e6
    }
    k5B.hrTimeToMilliseconds = $l8;

    function Ul8(A) {
        return A[0] * 1e6 + A[1] / 1000
    }
    k5B.hrTimeToMicroseconds = Ul8;

    function Xp1(A) {
        return Array.isArray(A) && A.length === 2 && typeof A[0] === "number" && typeof A[1] === "number"
    }
    k5B.isTimeInputHrTime = Xp1;

    function wl8(A) {
        return Xp1(A) || typeof A === "number" || A instanceof Date
    }
    k5B.isTimeInput = wl8;

    function v5B(A, Q) {
        let B = [A[0] + Q[0], A[1] + Q[1]];
        if (B[1] >= PsA) B[1] -= PsA, B[0] += 1;
        return B
    }
    k5B.addHrTimes = v5B
});
