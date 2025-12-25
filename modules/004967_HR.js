var HR = U((qhG, $hB) => {
    var YO3 = /\s+/g;
    class cRA {
        constructor(A, Q) {
            if (Q = XO3(Q), A instanceof cRA)
                if (A.loose === !!Q.loose && A.includePrerelease === !!Q.includePrerelease) return A;
                else return new cRA(A.raw, Q);
            if (A instanceof y10) return this.raw = A.value, this.set = [
                [A]
            ], this.formatted = void 0, this;
            if (this.options = Q, this.loose = !!Q.loose, this.includePrerelease = !!Q.includePrerelease, this.raw = A.trim().replace(YO3, " "), this.set = this.raw.split("||").map((B) => this.parseRange(B.trim())).filter((B) => B.length), !this.set.length) throw TypeError(`Invalid SemVer Range: ${this.raw}`);
            if (this.set.length > 1) {
                let B = this.set[0];
                if (this.set = this.set.filter((G) => !zhB(G[0])), this.set.length === 0) this.set = [B];
                else if (this.set.length > 1) {
                    for (let G of this.set)
                        if (G.length === 1 && FO3(G[0])) {
                            this.set = [G];
                            break
                        }
                }
            }
            this.formatted = void 0
        }
        get range() {
            if (this.formatted === void 0) {
                this.formatted = "";
                for (let A = 0; A < this.set.length; A++) {
                    if (A > 0) this.formatted += "||";
                    let Q = this.set[A];
                    for (let B = 0; B < Q.length; B++) {
                        if (B > 0) this.formatted += " ";
                        this.formatted += Q[B].toString().trim()
                    }
                }
            }
            return this.formatted
        }
        format() {
            return this.range
        }
        toString() {
            return this.range
        }
        parseRange(A) {
            let B = ((this.options.includePrerelease && HO3) | (this.options.loose && DO3)) + ":" + A,
                G = EhB.get(B);
            if (G) return G;
            let Z = this.options.loose,
                Y = Z ? Ww[nC.HYPHENRANGELOOSE] : Ww[nC.HYPHENRANGE];
            A = A.replace(Y, OO3(this.options.includePrerelease)), BJ("hyphen replace", A), A = A.replace(Ww[nC.COMPARATORTRIM], WO3), BJ("comparator trim", A), A = A.replace(Ww[nC.TILDETRIM], KO3), BJ("tilde trim", A), A = A.replace(Ww[nC.CARETTRIM], VO3), BJ("caret trim", A);
            let J = A.split(" ").map((K) => EO3(K, this.options)).join(" ").split(/\s+/).map((K) => LO3(K, this.options));
            if (Z) J = J.filter((K) => {
                return BJ("loose invalid filter", K, this.options), !!K.match(Ww[nC.COMPARATORLOOSE])
            });
            BJ("range list", J);
            let X = new Map,
                I = J.map((K) => new y10(K, this.options));
            for (let K of I) {
                if (zhB(K)) return [K];
                X.set(K.value, K)
            }
            if (X.size > 1 && X.has("")) X.delete("");
            let W = [...X.values()];
            return EhB.set(B, W), W
        }
        intersects(A, Q) {
            if (!(A instanceof cRA)) throw TypeError("a Range is required");
            return this.set.some((B) => {
                return ChB(B, Q) && A.set.some((G) => {
                    return ChB(G, Q) && B.every((Z) => {
                        return G.every((Y) => {
                            return Z.intersects(Y, Q)
                        })
                    })
                })
            })
        }
        test(A) {
            if (!A) return !1;
            if (typeof A === "string") try {
                A = new IO3(A, this.options)
            } catch (Q) {
                return !1
            }
            for (let Q = 0; Q < this.set.length; Q++)
                if (MO3(this.set[Q], A, this.options)) return !0;
            return !1
        }
    }
    $hB.exports = cRA;
    var JO3 = FhB(),
        EhB = new JO3,
        XO3 = M21(),
        y10 = lRA(),
        BJ = dRA(),
        IO3 = Zz(),
        {
            safeRe: Ww,
            t: nC,
            comparatorTrimReplace: WO3,
            tildeTrimReplace: KO3,
            caretTrimReplace: VO3
        } = iXA(),
        {
            FLAG_INCLUDE_PRERELEASE: HO3,
            FLAG_LOOSE: DO3
        } = mRA(),
        zhB = (A) => A.value === "<0.0.0-0",
        FO3 = (A) => A.value === "",
        ChB = (A, Q) => {
            let B = !0,
                G = A.slice(),
                Z = G.pop();
            while (B && G.length) B = G.every((Y) => {
                return Z.intersects(Y, Q)
            }), Z = G.pop();
            return B
        },
        EO3 = (A, Q) => {
            return BJ("comp", A, Q), A = $O3(A, Q), BJ("caret", A), A = zO3(A, Q), BJ("tildes", A), A = wO3(A, Q), BJ("xrange", A), A = NO3(A, Q), BJ("stars", A), A
        },
        aC = (A) => !A || A.toLowerCase() === "x" || A === "*",
        zO3 = (A, Q) => {
            return A.trim().split(/\s+/).map((B) => CO3(B, Q)).join(" ")
        },
        CO3 = (A, Q) => {
            let B = Q.loose ? Ww[nC.TILDELOOSE] : Ww[nC.TILDE];
            return A.replace(B, (G, Z, Y, J, X) => {
                BJ("tilde", A, G, Z, Y, J, X);
                let I;
                if (aC(Z)) I = "";
                else if (aC(Y)) I = `>=${Z}.0.0 <${+Z+1}.0.0-0`;
                else if (aC(J)) I = `>=${Z}.${Y}.0 <${Z}.${+Y+1}.0-0`;
                else if (X) BJ("replaceTilde pr", X), I = `>=${Z}.${Y}.${J}-${X} <${Z}.${+Y+1}.0-0`;
                else I = `>=${Z}.${Y}.${J} <${Z}.${+Y+1}.0-0`;
                return BJ("tilde return", I), I
            })
        },
        $O3 = (A, Q) => {
            return A.trim().split(/\s+/).map((B) => UO3(B, Q)).join(" ")
        },
        UO3 = (A, Q) => {
            BJ("caret", A, Q);
            let B = Q.loose ? Ww[nC.CARETLOOSE] : Ww[nC.CARET],
                G = Q.includePrerelease ? "-0" : "";
            return A.replace(B, (Z, Y, J, X, I) => {
                BJ("caret", A, Z, Y, J, X, I);
                let W;
                if (aC(Y)) W = "";
                else if (aC(J)) W = `>=${Y}.0.0${G} <${+Y+1}.0.0-0`;
                else if (aC(X))
                    if (Y === "0") W = `>=${Y}.${J}.0${G} <${Y}.${+J+1}.0-0`;
                    else W = `>=${Y}.${J}.0${G} <${+Y+1}.0.0-0`;
                else if (I)
                    if (BJ("replaceCaret pr", I), Y === "0")
                        if (J === "0") W = `>=${Y}.${J}.${X}-${I} <${Y}.${J}.${+X+1}-0`;
                        else W = `>=${Y}.${J}.${X}-${I} <${Y}.${+J+1}.0-0`;
                else W = `>=${Y}.${J}.${X}-${I} <${+Y+1}.0.0-0`;
                else if (BJ("no pr"), Y === "0")
                    if (J === "0") W = `>=${Y}.${J}.${X}${G} <${Y}.${J}.${+X+1}-0`;
                    else W = `>=${Y}.${J}.${X}${G} <${Y}.${+J+1}.0-0`;
                else W = `>=${Y}.${J}.${X} <${+Y+1}.0.0-0`;
                return BJ("caret return", W), W
            })
        },
        wO3 = (A, Q) => {
            return BJ("replaceXRanges", A, Q), A.split(/\s+/).map((B) => qO3(B, Q)).join(" ")
        },
        qO3 = (A, Q) => {
            A = A.trim();
            let B = Q.loose ? Ww[nC.XRANGELOOSE] : Ww[nC.XRANGE];
            return A.replace(B, (G, Z, Y, J, X, I) => {
                BJ("xRange", A, G, Z, Y, J, X, I);
                let W = aC(Y),
                    K = W || aC(J),
                    V = K || aC(X),
                    H = V;
                if (Z === "=" && H) Z = "";
                if (I = Q.includePrerelease ? "-0" : "", W)
                    if (Z === ">" || Z === "<") G = "<0.0.0-0";
                    else G = "*";
                else if (Z && H) {
                    if (K) J = 0;
                    if (X = 0, Z === ">")
                        if (Z = ">=", K) Y = +Y + 1, J = 0, X = 0;
                        else J = +J + 1, X = 0;
                    else if (Z === "<=")
                        if (Z = "<", K) Y = +Y + 1;
                        else J = +J + 1;
                    if (Z === "<") I = "-0";
                    G = `${Z+Y}.${J}.${X}${I}`
                } else if (K) G = `>=${Y}.0.0${I} <${+Y+1}.0.0-0`;
                else if (V) G = `>=${Y}.${J}.0${I} <${Y}.${+J+1}.0-0`;
                return BJ("xRange return", G), G
            })
        },
        NO3 = (A, Q) => {
            return BJ("replaceStars", A, Q), A.trim().replace(Ww[nC.STAR], "")
        },
        LO3 = (A, Q) => {
            return BJ("replaceGTE0", A, Q), A.trim().replace(Ww[Q.includePrerelease ? nC.GTE0PRE : nC.GTE0], "")
        },
        OO3 = (A) => (Q, B, G, Z, Y, J, X, I, W, K, V, H) => {
            if (aC(G)) B = "";
            else if (aC(Z)) B = `>=${G}.0.0${A?"-0":""}`;
            else if (aC(Y)) B = `>=${G}.${Z}.0${A?"-0":""}`;
            else if (J) B = `>=${B}`;
            else B = `>=${B}${A?"-0":""}`;
            if (aC(W)) I = "";
            else if (aC(K)) I = `<${+W+1}.0.0-0`;
            else if (aC(V)) I = `<${W}.${+K+1}.0-0`;
            else if (H) I = `<=${W}.${K}.${V}-${H}`;
            else if (A) I = `<${W}.${K}.${+V+1}-0`;
            else I = `<=${I}`;
            return `${B} ${I}`.trim()
        },
        MO3 = (A, Q, B) => {
            for (let G = 0; G < A.length; G++)
                if (!A[G].test(Q)) return !1;
            if (Q.prerelease.length && !B.includePrerelease) {
                for (let G = 0; G < A.length; G++) {
                    if (BJ(A[G].semver), A[G].semver === y10.ANY) continue;
                    if (A[G].semver.prerelease.length > 0) {
                        let Z = A[G].semver;
                        if (Z.major === Q.major && Z.minor === Q.minor && Z.patch === Q.patch) return !0
                    }
                }
                return !1
            }
            return !0
        }
});
