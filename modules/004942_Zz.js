var Zz = U((rfG, OfB) => {
    var R21 = dRA(),
        {
            MAX_LENGTH: qfB,
            MAX_SAFE_INTEGER: _21
        } = mRA(),
        {
            safeRe: NfB,
            safeSrc: LfB,
            t: j21
        } = iXA(),
        VL3 = M21(),
        {
            compareIdentifiers: nXA
        } = T10();
    class cT {
        constructor(A, Q) {
            if (Q = VL3(Q), A instanceof cT)
                if (A.loose === !!Q.loose && A.includePrerelease === !!Q.includePrerelease) return A;
                else A = A.version;
            else if (typeof A !== "string") throw TypeError(`Invalid version. Must be a string. Got type "${typeof A}".`);
            if (A.length > qfB) throw TypeError(`version is longer than ${qfB} characters`);
            R21("SemVer", A, Q), this.options = Q, this.loose = !!Q.loose, this.includePrerelease = !!Q.includePrerelease;
            let B = A.trim().match(Q.loose ? NfB[j21.LOOSE] : NfB[j21.FULL]);
            if (!B) throw TypeError(`Invalid Version: ${A}`);
            if (this.raw = A, this.major = +B[1], this.minor = +B[2], this.patch = +B[3], this.major > _21 || this.major < 0) throw TypeError("Invalid major version");
            if (this.minor > _21 || this.minor < 0) throw TypeError("Invalid minor version");
            if (this.patch > _21 || this.patch < 0) throw TypeError("Invalid patch version");
            if (!B[4]) this.prerelease = [];
            else this.prerelease = B[4].split(".").map((G) => {
                if (/^[0-9]+$/.test(G)) {
                    let Z = +G;
                    if (Z >= 0 && Z < _21) return Z
                }
                return G
            });
            this.build = B[5] ? B[5].split(".") : [], this.format()
        }
        format() {
            if (this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length) this.version += `-${this.prerelease.join(".")}`;
            return this.version
        }
        toString() {
            return this.version
        }
        compare(A) {
            if (R21("SemVer.compare", this.version, this.options, A), !(A instanceof cT)) {
                if (typeof A === "string" && A === this.version) return 0;
                A = new cT(A, this.options)
            }
            if (A.version === this.version) return 0;
            return this.compareMain(A) || this.comparePre(A)
        }
        compareMain(A) {
            if (!(A instanceof cT)) A = new cT(A, this.options);
            return nXA(this.major, A.major) || nXA(this.minor, A.minor) || nXA(this.patch, A.patch)
        }
        comparePre(A) {
            if (!(A instanceof cT)) A = new cT(A, this.options);
            if (this.prerelease.length && !A.prerelease.length) return -1;
            else if (!this.prerelease.length && A.prerelease.length) return 1;
            else if (!this.prerelease.length && !A.prerelease.length) return 0;
            let Q = 0;
            do {
                let B = this.prerelease[Q],
                    G = A.prerelease[Q];
                if (R21("prerelease compare", Q, B, G), B === void 0 && G === void 0) return 0;
                else if (G === void 0) return 1;
                else if (B === void 0) return -1;
                else if (B === G) continue;
                else return nXA(B, G)
            } while (++Q)
        }
        compareBuild(A) {
            if (!(A instanceof cT)) A = new cT(A, this.options);
            let Q = 0;
            do {
                let B = this.build[Q],
                    G = A.build[Q];
                if (R21("build compare", Q, B, G), B === void 0 && G === void 0) return 0;
                else if (G === void 0) return 1;
                else if (B === void 0) return -1;
                else if (B === G) continue;
                else return nXA(B, G)
            } while (++Q)
        }
        inc(A, Q, B) {
            if (A.startsWith("pre")) {
                if (!Q && B === !1) throw Error("invalid increment argument: identifier is empty");
                if (Q) {
                    let G = new RegExp(`^${this.options.loose?LfB[j21.PRERELEASELOOSE]:LfB[j21.PRERELEASE]}$`),
                        Z = `-${Q}`.match(G);
                    if (!Z || Z[1] !== Q) throw Error(`invalid identifier: ${Q}`)
                }
            }
            switch (A) {
                case "premajor":
                    this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", Q, B);
                    break;
                case "preminor":
                    this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", Q, B);
                    break;
                case "prepatch":
                    this.prerelease.length = 0, this.inc("patch", Q, B), this.inc("pre", Q, B);
                    break;
                case "prerelease":
                    if (this.prerelease.length === 0) this.inc("patch", Q, B);
                    this.inc("pre", Q, B);
                    break;
                case "release":
                    if (this.prerelease.length === 0) throw Error(`version ${this.raw} is not a prerelease`);
                    this.prerelease.length = 0;
                    break;
                case "major":
                    if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) this.major++;
                    this.minor = 0, this.patch = 0, this.prerelease = [];
                    break;
                case "minor":
                    if (this.patch !== 0 || this.prerelease.length === 0) this.minor++;
                    this.patch = 0, this.prerelease = [];
                    break;
                case "patch":
                    if (this.prerelease.length === 0) this.patch++;
                    this.prerelease = [];
                    break;
                case "pre": {
                    let G = Number(B) ? 1 : 0;
                    if (this.prerelease.length === 0) this.prerelease = [G];
                    else {
                        let Z = this.prerelease.length;
                        while (--Z >= 0)
                            if (typeof this.prerelease[Z] === "number") this.prerelease[Z]++, Z = -2;
                        if (Z === -1) {
                            if (Q === this.prerelease.join(".") && B === !1) throw Error("invalid increment argument: identifier already exists");
                            this.prerelease.push(G)
                        }
                    }
                    if (Q) {
                        let Z = [Q, G];
                        if (B === !1) Z = [Q];
                        if (nXA(this.prerelease[0], Q) === 0) {
                            if (isNaN(this.prerelease[1])) this.prerelease = Z
                        } else this.prerelease = Z
                    }
                    break
                }
                default:
                    throw Error(`invalid increment argument: ${A}`)
            }
            if (this.raw = this.format(), this.build.length) this.raw += `+${this.build.join(".")}`;
            return this
        }
    }
    OfB.exports = cT
});
