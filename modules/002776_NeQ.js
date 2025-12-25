var NeQ = U((b9G, qeQ) => {
    var CeQ = RM(),
        im1 = mqA(),
        {
            ANY: lm1
        } = im1,
        cqA = pqA(),
        nm1 = MM(),
        eT8 = (A, Q, B = {}) => {
            if (A === Q) return !0;
            A = new CeQ(A, B), Q = new CeQ(Q, B);
            let G = !1;
            A: for (let Z of A.set) {
                for (let Y of Q.set) {
                    let J = QP8(Z, Y, B);
                    if (G = G || J !== null, J) continue A
                }
                if (G) return !1
            }
            return !0
        },
        AP8 = [new im1(">=0.0.0-0")],
        $eQ = [new im1(">=0.0.0")],
        QP8 = (A, Q, B) => {
            if (A === Q) return !0;
            if (A.length === 1 && A[0].semver === lm1)
                if (Q.length === 1 && Q[0].semver === lm1) return !0;
                else if (B.includePrerelease) A = AP8;
            else A = $eQ;
            if (Q.length === 1 && Q[0].semver === lm1)
                if (B.includePrerelease) return !0;
                else Q = $eQ;
            let G = new Set,
                Z, Y;
            for (let D of A)
                if (D.operator === ">" || D.operator === ">=") Z = UeQ(Z, D, B);
                else if (D.operator === "<" || D.operator === "<=") Y = weQ(Y, D, B);
            else G.add(D.semver);
            if (G.size > 1) return null;
            let J;
            if (Z && Y) {
                if (J = nm1(Z.semver, Y.semver, B), J > 0) return null;
                else if (J === 0 && (Z.operator !== ">=" || Y.operator !== "<=")) return null
            }
            for (let D of G) {
                if (Z && !cqA(D, String(Z), B)) return null;
                if (Y && !cqA(D, String(Y), B)) return null;
                for (let F of Q)
                    if (!cqA(D, String(F), B)) return !1;
                return !0
            }
            let X, I, W, K, V = Y && !B.includePrerelease && Y.semver.prerelease.length ? Y.semver : !1,
                H = Z && !B.includePrerelease && Z.semver.prerelease.length ? Z.semver : !1;
            if (V && V.prerelease.length === 1 && Y.operator === "<" && V.prerelease[0] === 0) V = !1;
            for (let D of Q) {
                if (K = K || D.operator === ">" || D.operator === ">=", W = W || D.operator === "<" || D.operator === "<=", Z) {
                    if (H) {
                        if (D.semver.prerelease && D.semver.prerelease.length && D.semver.major === H.major && D.semver.minor === H.minor && D.semver.patch === H.patch) H = !1
                    }
                    if (D.operator === ">" || D.operator === ">=") {
                        if (X = UeQ(Z, D, B), X === D && X !== Z) return !1
                    } else if (Z.operator === ">=" && !cqA(Z.semver, String(D), B)) return !1
                }
                if (Y) {
                    if (V) {
                        if (D.semver.prerelease && D.semver.prerelease.length && D.semver.major === V.major && D.semver.minor === V.minor && D.semver.patch === V.patch) V = !1
                    }
                    if (D.operator === "<" || D.operator === "<=") {
                        if (I = weQ(Y, D, B), I === D && I !== Y) return !1
                    } else if (Y.operator === "<=" && !cqA(Y.semver, String(D), B)) return !1
                }
                if (!D.operator && (Y || Z) && J !== 0) return !1
            }
            if (Z && W && !Y && J !== 0) return !1;
            if (Y && K && !Z && J !== 0) return !1;
            if (H || V) return !1;
            return !0
        },
        UeQ = (A, Q, B) => {
            if (!A) return Q;
            let G = nm1(A.semver, Q.semver, B);
            return G > 0 ? A : G < 0 ? Q : Q.operator === ">" && A.operator === ">=" ? Q : A
        },
        weQ = (A, Q, B) => {
            if (!A) return Q;
            let G = nm1(A.semver, Q.semver, B);
            return G < 0 ? A : G > 0 ? Q : Q.operator === "<" && A.operator === "<=" ? Q : A
        };
    qeQ.exports = eT8
});
