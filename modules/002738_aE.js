var aE = U((t2G, lsQ) => {
    var IsA = hqA(),
        {
            MAX_LENGTH: csQ,
            MAX_SAFE_INTEGER: WsA
        } = fqA(),
        {
            safeRe: KsA,
            t: VsA
        } = bZA(),
        Kj8 = XsA(),
        {
            compareIdentifiers: fZA
        } = fm1();
    class aj {
        constructor(A, Q) {
            if (Q = Kj8(Q), A instanceof aj)
                if (A.loose === !!Q.loose && A.includePrerelease === !!Q.includePrerelease) return A;
                else A = A.version;
            else if (typeof A !== "string") throw TypeError(`Invalid version. Must be a string. Got type "${typeof A}".`);
            if (A.length > csQ) throw TypeError(`version is longer than ${csQ} characters`);
            IsA("SemVer", A, Q), this.options = Q, this.loose = !!Q.loose, this.includePrerelease = !!Q.includePrerelease;
            let B = A.trim().match(Q.loose ? KsA[VsA.LOOSE] : KsA[VsA.FULL]);
            if (!B) throw TypeError(`Invalid Version: ${A}`);
            if (this.raw = A, this.major = +B[1], this.minor = +B[2], this.patch = +B[3], this.major > WsA || this.major < 0) throw TypeError("Invalid major version");
            if (this.minor > WsA || this.minor < 0) throw TypeError("Invalid minor version");
            if (this.patch > WsA || this.patch < 0) throw TypeError("Invalid patch version");
            if (!B[4]) this.prerelease = [];
            else this.prerelease = B[4].split(".").map((G) => {
                if (/^[0-9]+$/.test(G)) {
                    let Z = +G;
                    if (Z >= 0 && Z < WsA) return Z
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
            if (IsA("SemVer.compare", this.version, this.options, A), !(A instanceof aj)) {
                if (typeof A === "string" && A === this.version) return 0;
                A = new aj(A, this.options)
            }
            if (A.version === this.version) return 0;
            return this.compareMain(A) || this.comparePre(A)
        }
        compareMain(A) {
            if (!(A instanceof aj)) A = new aj(A, this.options);
            return fZA(this.major, A.major) || fZA(this.minor, A.minor) || fZA(this.patch, A.patch)
        }
        comparePre(A) {
            if (!(A instanceof aj)) A = new aj(A, this.options);
            if (this.prerelease.length && !A.prerelease.length) return -1;
            else if (!this.prerelease.length && A.prerelease.length) return 1;
            else if (!this.prerelease.length && !A.prerelease.length) return 0;
            let Q = 0;
            do {
                let B = this.prerelease[Q],
                    G = A.prerelease[Q];
                if (IsA("prerelease compare", Q, B, G), B === void 0 && G === void 0) return 0;
                else if (G === void 0) return 1;
                else if (B === void 0) return -1;
                else if (B === G) continue;
                else return fZA(B, G)
            } while (++Q)
        }
        compareBuild(A) {
            if (!(A instanceof aj)) A = new aj(A, this.options);
            let Q = 0;
            do {
                let B = this.build[Q],
                    G = A.build[Q];
                if (IsA("build compare", Q, B, G), B === void 0 && G === void 0) return 0;
                else if (G === void 0) return 1;
                else if (B === void 0) return -1;
                else if (B === G) continue;
                else return fZA(B, G)
            } while (++Q)
        }
        inc(A, Q, B) {
            if (A.startsWith("pre")) {
                if (!Q && B === !1) throw Error("invalid increment argument: identifier is empty");
                if (Q) {
                    let G = `-${Q}`.match(this.options.loose ? KsA[VsA.PRERELEASELOOSE] : KsA[VsA.PRERELEASE]);
                    if (!G || G[1] !== Q) throw Error(`invalid identifier: ${Q}`)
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
                        if (fZA(this.prerelease[0], Q) === 0) {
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
    lsQ.exports = aj
});
