var xtQ = U((q9G, StQ) => {
    var QT8 = aE(),
        BT8 = q1A(),
        {
            safeRe: zsA,
            t: CsA
        } = bZA(),
        GT8 = (A, Q) => {
            if (A instanceof QT8) return A;
            if (typeof A === "number") A = String(A);
            if (typeof A !== "string") return null;
            Q = Q || {};
            let B = null;
            if (!Q.rtl) B = A.match(Q.includePrerelease ? zsA[CsA.COERCEFULL] : zsA[CsA.COERCE]);
            else {
                let I = Q.includePrerelease ? zsA[CsA.COERCERTLFULL] : zsA[CsA.COERCERTL],
                    W;
                while ((W = I.exec(A)) && (!B || B.index + B[0].length !== A.length)) {
                    if (!B || W.index + W[0].length !== B.index + B[0].length) B = W;
                    I.lastIndex = W.index + W[1].length + W[2].length
                }
                I.lastIndex = -1
            }
            if (B === null) return null;
            let G = B[2],
                Z = B[3] || "0",
                Y = B[4] || "0",
                J = Q.includePrerelease && B[5] ? `-${B[5]}` : "",
                X = Q.includePrerelease && B[6] ? `+${B[6]}` : "";
            return BT8(`${G}.${Z}.${Y}${J}${X}`, Q)
        };
    StQ.exports = GT8
});
