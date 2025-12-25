var RM = U((L9G, gtQ) => {
    var ZT8 = /\s+/g;
    class uqA {
        constructor(A, Q) {
            if (Q = JT8(Q), A instanceof uqA)
                if (A.loose === !!Q.loose && A.includePrerelease === !!Q.includePrerelease) return A;
                else return new uqA(A.raw, Q);
            if (A instanceof mm1) return this.raw = A.value, this.set = [
                [A]
            ], this.formatted = void 0, this;
            if (this.options = Q, this.loose = !!Q.loose, this.includePrerelease = !!Q.includePrerelease, this.raw = A.trim().replace(ZT8, " "), this.set = this.raw.split("||").map((B) => this.parseRange(B.trim())).filter((B) => B.length), !this.set.length) throw TypeError(`Invalid SemVer Range: ${this.raw}`);
            if (this.set.length > 1) {
                let B = this.set[0];
                if (this.set = this.set.filter((G) => !ftQ(G[0])), this.set.length === 0) this.set = [B];
                else if (this.set.length > 1) {
                    for (let G of this.set)
                        if (G.length === 1 && DT8(G[0])) {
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
            let B = ((this.options.includePrerelease && VT8) | (this.options.loose && HT8)) + ":" + A,
                G = btQ.get(B);
            if (G) return G;
            let Z = this.options.loose,
                Y = Z ? cU[LC.HYPHENRANGELOOSE] : cU[LC.HYPHENRANGE];
            A = A.replace(Y, LT8(this.options.includePrerelease)), oY("hyphen replace", A), A = A.replace(cU[LC.COMPARATORTRIM], IT8), oY("comparator trim", A), A = A.replace(cU[LC.TILDETRIM], WT8), oY("tilde trim", A), A = A.replace(cU[LC.CARETTRIM], KT8), oY("caret trim", A);
            let J = A.split(" ").map((K) => FT8(K, this.options)).join(" ").split(/\s+/).map((K) => NT8(K, this.options));
            if (Z) J = J.filter((K) => {
                return oY("loose invalid filter", K, this.options), !!K.match(cU[LC.COMPARATORLOOSE])
            });
            oY("range list", J);
            let X = new Map,
                I = J.map((K) => new mm1(K, this.options));
            for (let K of I) {
                if (ftQ(K)) return [K];
                X.set(K.value, K)
            }
            if (X.size > 1 && X.has("")) X.delete("");
            let W = [...X.values()];
            return btQ.set(B, W), W
        }
        intersects(A, Q) {
            if (!(A instanceof uqA)) throw TypeError("a Range is required");
            return this.set.some((B) => {
                return htQ(B, Q) && A.set.some((G) => {
                    return htQ(G, Q) && B.every((Z) => {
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
                A = new XT8(A, this.options)
            } catch (Q) {
                return !1
            }
            for (let Q = 0; Q < this.set.length; Q++)
                if (OT8(this.set[Q], A, this.options)) return !0;
            return !1
        }
    }
    gtQ.exports = uqA;
    var YT8 = ktQ(),
        btQ = new YT8,
        JT8 = XsA(),
        mm1 = mqA(),
        oY = hqA(),
        XT8 = aE(),
        {
            safeRe: cU,
            t: LC,
            comparatorTrimReplace: IT8,
            tildeTrimReplace: WT8,
            caretTrimReplace: KT8
        } = bZA(),
        {
            FLAG_INCLUDE_PRERELEASE: VT8,
            FLAG_LOOSE: HT8
        } = fqA(),
        ftQ = (A) => A.value === "<0.0.0-0",
        DT8 = (A) => A.value === "",
        htQ = (A, Q) => {
            let B = !0,
                G = A.slice(),
                Z = G.pop();
            while (B && G.length) B = G.every((Y) => {
                return Z.intersects(Y, Q)
            }), Z = G.pop();
            return B
        },
        FT8 = (A, Q) => {
            return oY("comp", A, Q), A = CT8(A, Q), oY("caret", A), A = ET8(A, Q), oY("tildes", A), A = UT8(A, Q), oY("xrange", A), A = qT8(A, Q), oY("stars", A), A
        },
        OC = (A) => !A || A.toLowerCase() === "x" || A === "*",
        ET8 = (A, Q) => {
            return A.trim().split(/\s+/).map((B) => zT8(B, Q)).join(" ")
        },
        zT8 = (A, Q) => {
            let B = Q.loose ? cU[LC.TILDELOOSE] : cU[LC.TILDE];
            return A.replace(B, (G, Z, Y, J, X) => {
                oY("tilde", A, G, Z, Y, J, X);
                let I;
                if (OC(Z)) I = "";
                else if (OC(Y)) I = `>=${Z}.0.0 <${+Z+1}.0.0-0`;
                else if (OC(J)) I = `>=${Z}.${Y}.0 <${Z}.${+Y+1}.0-0`;
                else if (X) oY("replaceTilde pr", X), I = `>=${Z}.${Y}.${J}-${X} <${Z}.${+Y+1}.0-0`;
                else I = `>=${Z}.${Y}.${J} <${Z}.${+Y+1}.0-0`;
                return oY("tilde return", I), I
            })
        },
        CT8 = (A, Q) => {
            return A.trim().split(/\s+/).map((B) => $T8(B, Q)).join(" ")
        },
        $T8 = (A, Q) => {
            oY("caret", A, Q);
            let B = Q.loose ? cU[LC.CARETLOOSE] : cU[LC.CARET],
                G = Q.includePrerelease ? "-0" : "";
            return A.replace(B, (Z, Y, J, X, I) => {
                oY("caret", A, Z, Y, J, X, I);
                let W;
                if (OC(Y)) W = "";
                else if (OC(J)) W = `>=${Y}.0.0${G} <${+Y+1}.0.0-0`;
                else if (OC(X))
                    if (Y === "0") W = `>=${Y}.${J}.0${G} <${Y}.${+J+1}.0-0`;
                    else W = `>=${Y}.${J}.0${G} <${+Y+1}.0.0-0`;
                else if (I)
                    if (oY("replaceCaret pr", I), Y === "0")
                        if (J === "0") W = `>=${Y}.${J}.${X}-${I} <${Y}.${J}.${+X+1}-0`;
                        else W = `>=${Y}.${J}.${X}-${I} <${Y}.${+J+1}.0-0`;
                else W = `>=${Y}.${J}.${X}-${I} <${+Y+1}.0.0-0`;
                else if (oY("no pr"), Y === "0")
                    if (J === "0") W = `>=${Y}.${J}.${X}${G} <${Y}.${J}.${+X+1}-0`;
                    else W = `>=${Y}.${J}.${X}${G} <${Y}.${+J+1}.0-0`;
                else W = `>=${Y}.${J}.${X} <${+Y+1}.0.0-0`;
                return oY("caret return", W), W
            })
        },
        UT8 = (A, Q) => {
            return oY("replaceXRanges", A, Q), A.split(/\s+/).map((B) => wT8(B, Q)).join(" ")
        },
        wT8 = (A, Q) => {
            A = A.trim();
            let B = Q.loose ? cU[LC.XRANGELOOSE] : cU[LC.XRANGE];
            return A.replace(B, (G, Z, Y, J, X, I) => {
                oY("xRange", A, G, Z, Y, J, X, I);
                let W = OC(Y),
                    K = W || OC(J),
                    V = K || OC(X),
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
                return oY("xRange return", G), G
            })
        },
        qT8 = (A, Q) => {
            return oY("replaceStars", A, Q), A.trim().replace(cU[LC.STAR], "")
        },
        NT8 = (A, Q) => {
            return oY("replaceGTE0", A, Q), A.trim().replace(cU[Q.includePrerelease ? LC.GTE0PRE : LC.GTE0], "")
        },
        LT8 = (A) => (Q, B, G, Z, Y, J, X, I, W, K, V, H) => {
            if (OC(G)) B = "";
            else if (OC(Z)) B = `>=${G}.0.0${A?"-0":""}`;
            else if (OC(Y)) B = `>=${G}.${Z}.0${A?"-0":""}`;
            else if (J) B = `>=${B}`;
            else B = `>=${B}${A?"-0":""}`;
            if (OC(W)) I = "";
            else if (OC(K)) I = `<${+W+1}.0.0-0`;
            else if (OC(V)) I = `<${W}.${+K+1}.0-0`;
            else if (H) I = `<=${W}.${K}.${V}-${H}`;
            else if (A) I = `<${W}.${K}.${+V+1}-0`;
            else I = `<=${I}`;
            return `${B} ${I}`.trim()
        },
        OT8 = (A, Q, B) => {
            for (let G = 0; G < A.length; G++)
                if (!A[G].test(Q)) return !1;
            if (Q.prerelease.length && !B.includePrerelease) {
                for (let G = 0; G < A.length; G++) {
                    if (oY(A[G].semver), A[G].semver === mm1.ANY) continue;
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
