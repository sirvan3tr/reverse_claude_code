var Gi1 = U((DKG, EHB) => {
    var Y13 = /\s+/g;
    class ZLA {
        constructor(A, Q) {
            if (Q = X13(Q), A instanceof ZLA)
                if (A.loose === !!Q.loose && A.includePrerelease === !!Q.includePrerelease) return A;
                else return new ZLA(A.raw, Q);
            if (A instanceof Zi1) return this.raw = A.value, this.set = [
                [A]
            ], this.formatted = void 0, this;
            if (this.options = Q, this.loose = !!Q.loose, this.includePrerelease = !!Q.includePrerelease, this.raw = A.trim().replace(Y13, " "), this.set = this.raw.split("||").map((B) => this.parseRange(B.trim())).filter((B) => B.length), !this.set.length) throw TypeError(`Invalid SemVer Range: ${this.raw}`);
            if (this.set.length > 1) {
                let B = this.set[0];
                if (this.set = this.set.filter((G) => !DHB(G[0])), this.set.length === 0) this.set = [B];
                else if (this.set.length > 1) {
                    for (let G of this.set)
                        if (G.length === 1 && F13(G[0])) {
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
            let B = ((this.options.includePrerelease && H13) | (this.options.loose && D13)) + ":" + A,
                G = HHB.get(B);
            if (G) return G;
            let Z = this.options.loose,
                Y = Z ? aU[MC.HYPHENRANGELOOSE] : aU[MC.HYPHENRANGE];
            A = A.replace(Y, O13(this.options.includePrerelease)), rY("hyphen replace", A), A = A.replace(aU[MC.COMPARATORTRIM], W13), rY("comparator trim", A), A = A.replace(aU[MC.TILDETRIM], K13), rY("tilde trim", A), A = A.replace(aU[MC.CARETTRIM], V13), rY("caret trim", A);
            let J = A.split(" ").map((K) => E13(K, this.options)).join(" ").split(/\s+/).map((K) => L13(K, this.options));
            if (Z) J = J.filter((K) => {
                return rY("loose invalid filter", K, this.options), !!K.match(aU[MC.COMPARATORLOOSE])
            });
            rY("range list", J);
            let X = new Map,
                I = J.map((K) => new Zi1(K, this.options));
            for (let K of I) {
                if (DHB(K)) return [K];
                X.set(K.value, K)
            }
            if (X.size > 1 && X.has("")) X.delete("");
            let W = [...X.values()];
            return HHB.set(B, W), W
        }
        intersects(A, Q) {
            if (!(A instanceof ZLA)) throw TypeError("a Range is required");
            return this.set.some((B) => {
                return FHB(B, Q) && A.set.some((G) => {
                    return FHB(G, Q) && B.every((Z) => {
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
                A = new I13(A, this.options)
            } catch (Q) {
                return !1
            }
            for (let Q = 0; Q < this.set.length; Q++)
                if (M13(this.set[Q], A, this.options)) return !0;
            return !1
        }
    }
    EHB.exports = ZLA;
    var J13 = iVB(),
        HHB = new J13,
        X13 = veA(),
        Zi1 = VHB(),
        rY = QLA(),
        I13 = SYA(),
        {
            safeRe: aU,
            t: MC,
            comparatorTrimReplace: W13,
            tildeTrimReplace: K13,
            caretTrimReplace: V13
        } = BLA(),
        {
            FLAG_INCLUDE_PRERELEASE: H13,
            FLAG_LOOSE: D13
        } = yeA(),
        DHB = (A) => A.value === "<0.0.0-0",
        F13 = (A) => A.value === "",
        FHB = (A, Q) => {
            let B = !0,
                G = A.slice(),
                Z = G.pop();
            while (B && G.length) B = G.every((Y) => {
                return Z.intersects(Y, Q)
            }), Z = G.pop();
            return B
        },
        E13 = (A, Q) => {
            return rY("comp", A, Q), A = $13(A, Q), rY("caret", A), A = z13(A, Q), rY("tildes", A), A = w13(A, Q), rY("xrange", A), A = N13(A, Q), rY("stars", A), A
        },
        RC = (A) => !A || A.toLowerCase() === "x" || A === "*",
        z13 = (A, Q) => {
            return A.trim().split(/\s+/).map((B) => C13(B, Q)).join(" ")
        },
        C13 = (A, Q) => {
            let B = Q.loose ? aU[MC.TILDELOOSE] : aU[MC.TILDE];
            return A.replace(B, (G, Z, Y, J, X) => {
                rY("tilde", A, G, Z, Y, J, X);
                let I;
                if (RC(Z)) I = "";
                else if (RC(Y)) I = `>=${Z}.0.0 <${+Z+1}.0.0-0`;
                else if (RC(J)) I = `>=${Z}.${Y}.0 <${Z}.${+Y+1}.0-0`;
                else if (X) rY("replaceTilde pr", X), I = `>=${Z}.${Y}.${J}-${X} <${Z}.${+Y+1}.0-0`;
                else I = `>=${Z}.${Y}.${J} <${Z}.${+Y+1}.0-0`;
                return rY("tilde return", I), I
            })
        },
        $13 = (A, Q) => {
            return A.trim().split(/\s+/).map((B) => U13(B, Q)).join(" ")
        },
        U13 = (A, Q) => {
            rY("caret", A, Q);
            let B = Q.loose ? aU[MC.CARETLOOSE] : aU[MC.CARET],
                G = Q.includePrerelease ? "-0" : "";
            return A.replace(B, (Z, Y, J, X, I) => {
                rY("caret", A, Z, Y, J, X, I);
                let W;
                if (RC(Y)) W = "";
                else if (RC(J)) W = `>=${Y}.0.0${G} <${+Y+1}.0.0-0`;
                else if (RC(X))
                    if (Y === "0") W = `>=${Y}.${J}.0${G} <${Y}.${+J+1}.0-0`;
                    else W = `>=${Y}.${J}.0${G} <${+Y+1}.0.0-0`;
                else if (I)
                    if (rY("replaceCaret pr", I), Y === "0")
                        if (J === "0") W = `>=${Y}.${J}.${X}-${I} <${Y}.${J}.${+X+1}-0`;
                        else W = `>=${Y}.${J}.${X}-${I} <${Y}.${+J+1}.0-0`;
                else W = `>=${Y}.${J}.${X}-${I} <${+Y+1}.0.0-0`;
                else if (rY("no pr"), Y === "0")
                    if (J === "0") W = `>=${Y}.${J}.${X}${G} <${Y}.${J}.${+X+1}-0`;
                    else W = `>=${Y}.${J}.${X}${G} <${Y}.${+J+1}.0-0`;
                else W = `>=${Y}.${J}.${X} <${+Y+1}.0.0-0`;
                return rY("caret return", W), W
            })
        },
        w13 = (A, Q) => {
            return rY("replaceXRanges", A, Q), A.split(/\s+/).map((B) => q13(B, Q)).join(" ")
        },
        q13 = (A, Q) => {
            A = A.trim();
            let B = Q.loose ? aU[MC.XRANGELOOSE] : aU[MC.XRANGE];
            return A.replace(B, (G, Z, Y, J, X, I) => {
                rY("xRange", A, G, Z, Y, J, X, I);
                let W = RC(Y),
                    K = W || RC(J),
                    V = K || RC(X),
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
                return rY("xRange return", G), G
            })
        },
        N13 = (A, Q) => {
            return rY("replaceStars", A, Q), A.trim().replace(aU[MC.STAR], "")
        },
        L13 = (A, Q) => {
            return rY("replaceGTE0", A, Q), A.trim().replace(aU[Q.includePrerelease ? MC.GTE0PRE : MC.GTE0], "")
        },
        O13 = (A) => (Q, B, G, Z, Y, J, X, I, W, K, V, H) => {
            if (RC(G)) B = "";
            else if (RC(Z)) B = `>=${G}.0.0${A?"-0":""}`;
            else if (RC(Y)) B = `>=${G}.${Z}.0${A?"-0":""}`;
            else if (J) B = `>=${B}`;
            else B = `>=${B}${A?"-0":""}`;
            if (RC(W)) I = "";
            else if (RC(K)) I = `<${+W+1}.0.0-0`;
            else if (RC(V)) I = `<${W}.${+K+1}.0-0`;
            else if (H) I = `<=${W}.${K}.${V}-${H}`;
            else if (A) I = `<${W}.${K}.${+V+1}-0`;
            else I = `<=${I}`;
            return `${B} ${I}`.trim()
        },
        M13 = (A, Q, B) => {
            for (let G = 0; G < A.length; G++)
                if (!A[G].test(Q)) return !1;
            if (Q.prerelease.length && !B.includePrerelease) {
                for (let G = 0; G < A.length; G++) {
                    if (rY(A[G].semver), A[G].semver === Zi1.ANY) continue;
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
