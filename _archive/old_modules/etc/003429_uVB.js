var uVB = U((BKG, gVB) => {
    var bA3 = SYA(),
        fA3 = hVB(),
        {
            safeRe: heA,
            t: geA
        } = BLA(),
        hA3 = (A, Q) => {
            if (A instanceof bA3) return A;
            if (typeof A === "number") A = String(A);
            if (typeof A !== "string") return null;
            Q = Q || {};
            let B = null;
            if (!Q.rtl) B = A.match(Q.includePrerelease ? heA[geA.COERCEFULL] : heA[geA.COERCE]);
            else {
                let I = Q.includePrerelease ? heA[geA.COERCERTLFULL] : heA[geA.COERCERTL],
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
            return fA3(`${G}.${Z}.${Y}${J}${X}`, Q)
        };
    gVB.exports = hA3
});
