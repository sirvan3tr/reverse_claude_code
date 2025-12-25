var QgB = U((vhG, AgB) => {
    var rhB = HR(),
        h10 = lRA(),
        {
            ANY: f10
        } = h10,
        aRA = nRA(),
        g10 = VR(),
        AM3 = (A, Q, B = {}) => {
            if (A === Q) return !0;
            A = new rhB(A, B), Q = new rhB(Q, B);
            let G = !1;
            A: for (let Z of A.set) {
                for (let Y of Q.set) {
                    let J = BM3(Z, Y, B);
                    if (G = G || J !== null, J) continue A
                }
                if (G) return !1
            }
            return !0
        },
        QM3 = [new h10(">=0.0.0-0")],
        shB = [new h10(">=0.0.0")],
        BM3 = (A, Q, B) => {
            if (A === Q) return !0;
            if (A.length === 1 && A[0].semver === f10)
                if (Q.length === 1 && Q[0].semver === f10) return !0;
                else if (B.includePrerelease) A = QM3;
            else A = shB;
            if (Q.length === 1 && Q[0].semver === f10)
                if (B.includePrerelease) return !0;
                else Q = shB;
            let G = new Set,
                Z, Y;
            for (let D of A)
                if (D.operator === ">" || D.operator === ">=") Z = thB(Z, D, B);
                else if (D.operator === "<" || D.operator === "<=") Y = ehB(Y, D, B);
            else G.add(D.semver);
            if (G.size > 1) return null;
            let J;
            if (Z && Y) {
                if (J = g10(Z.semver, Y.semver, B), J > 0) return null;
                else if (J === 0 && (Z.operator !== ">=" || Y.operator !== "<=")) return null
            }
            for (let D of G) {
                if (Z && !aRA(D, String(Z), B)) return null;
                if (Y && !aRA(D, String(Y), B)) return null;
                for (let F of Q)
                    if (!aRA(D, String(F), B)) return !1;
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
                        if (X = thB(Z, D, B), X === D && X !== Z) return !1
                    } else if (Z.operator === ">=" && !aRA(Z.semver, String(D), B)) return !1
                }
                if (Y) {
                    if (V) {
                        if (D.semver.prerelease && D.semver.prerelease.length && D.semver.major === V.major && D.semver.minor === V.minor && D.semver.patch === V.patch) V = !1
                    }
                    if (D.operator === "<" || D.operator === "<=") {
                        if (I = ehB(Y, D, B), I === D && I !== Y) return !1
                    } else if (Y.operator === "<=" && !aRA(Y.semver, String(D), B)) return !1
                }
                if (!D.operator && (Y || Z) && J !== 0) return !1
            }
            if (Z && W && !Y && J !== 0) return !1;
            if (Y && K && !Z && J !== 0) return !1;
            if (H || V) return !1;
            return !0
        },
        thB = (A, Q, B) => {
            if (!A) return Q;
            let G = g10(A.semver, Q.semver, B);
            return G > 0 ? A : G < 0 ? Q : Q.operator === ">" && A.operator === ">=" ? Q : A
        },
        ehB = (A, Q, B) => {
            if (!A) return Q;
            let G = g10(A.semver, Q.semver, B);
            return G < 0 ? A : G > 0 ? Q : Q.operator === "<" && A.operator === "<=" ? Q : A
        };
    AgB.exports = AM3
});
