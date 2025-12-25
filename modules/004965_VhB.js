var VhB = U((UhG, KhB) => {
    var BO3 = Zz(),
        GO3 = pQA(),
        {
            safeRe: y21,
            t: v21
        } = iXA(),
        ZO3 = (A, Q) => {
            if (A instanceof BO3) return A;
            if (typeof A === "number") A = String(A);
            if (typeof A !== "string") return null;
            Q = Q || {};
            let B = null;
            if (!Q.rtl) B = A.match(Q.includePrerelease ? y21[v21.COERCEFULL] : y21[v21.COERCE]);
            else {
                let I = Q.includePrerelease ? y21[v21.COERCERTLFULL] : y21[v21.COERCERTL],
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
            return GO3(`${G}.${Z}.${Y}${J}${X}`, Q)
        };
    KhB.exports = ZO3
});
