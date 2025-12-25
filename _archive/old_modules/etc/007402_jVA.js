var jVA = U((tC2) => {
    Object.defineProperty(tC2, "__esModule", {
        value: !0
    });
    tC2.minDeadline = JN5;
    tC2.getDeadlineTimeoutString = IN5;
    tC2.getRelativeTimeout = KN5;
    tC2.deadlineToString = VN5;
    tC2.formatDateDifference = HN5;

    function JN5(...A) {
        let Q = 1 / 0;
        for (let B of A) {
            let G = B instanceof Date ? B.getTime() : B;
            if (G < Q) Q = G
        }
        return Q
    }
    var XN5 = [
        ["m", 1],
        ["S", 1000],
        ["M", 60000],
        ["H", 3600000]
    ];

    function IN5(A) {
        let Q = new Date().getTime();
        if (A instanceof Date) A = A.getTime();
        let B = Math.max(A - Q, 0);
        for (let [G, Z] of XN5) {
            let Y = B / Z;
            if (Y < 1e8) return String(Math.ceil(Y)) + G
        }
        throw Error("Deadline is too far in the future")
    }
    var WN5 = 2147483647;

    function KN5(A) {
        let Q = A instanceof Date ? A.getTime() : A,
            B = new Date().getTime(),
            G = Q - B;
        if (G < 0) return 0;
        else if (G > WN5) return 1 / 0;
        else return G
    }

    function VN5(A) {
        if (A instanceof Date) return A.toISOString();
        else {
            let Q = new Date(A);
            if (Number.isNaN(Q.getTime())) return "" + A;
            else return Q.toISOString()
        }
    }

    function HN5(A, Q) {
        return ((Q.getTime() - A.getTime()) / 1000).toFixed(3) + "s"
    }
});
