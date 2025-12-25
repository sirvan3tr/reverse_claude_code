var mqA = U((O9G, ltQ) => {
    var dqA = Symbol("SemVer ANY");
    class $sA {
        static get ANY() {
            return dqA
        }
        constructor(A, Q) {
            if (Q = utQ(Q), A instanceof $sA)
                if (A.loose === !!Q.loose) return A;
                else A = A.value;
            if (A = A.trim().split(/\s+/).join(" "), pm1("comparator", A, Q), this.options = Q, this.loose = !!Q.loose, this.parse(A), this.semver === dqA) this.value = "";
            else this.value = this.operator + this.semver.version;
            pm1("comp", this)
        }
        parse(A) {
            let Q = this.options.loose ? mtQ[dtQ.COMPARATORLOOSE] : mtQ[dtQ.COMPARATOR],
                B = A.match(Q);
            if (!B) throw TypeError(`Invalid comparator: ${A}`);
            if (this.operator = B[1] !== void 0 ? B[1] : "", this.operator === "=") this.operator = "";
            if (!B[2]) this.semver = dqA;
            else this.semver = new ptQ(B[2], this.options.loose)
        }
        toString() {
            return this.value
        }
        test(A) {
            if (pm1("Comparator.test", A, this.options.loose), this.semver === dqA || A === dqA) return !0;
            if (typeof A === "string") try {
                A = new ptQ(A, this.options)
            } catch (Q) {
                return !1
            }
            return dm1(A, this.operator, this.semver, this.options)
        }
        intersects(A, Q) {
            if (!(A instanceof $sA)) throw TypeError("a Comparator is required");
            if (this.operator === "") {
                if (this.value === "") return !0;
                return new ctQ(A.value, Q).test(this.value)
            } else if (A.operator === "") {
                if (A.value === "") return !0;
                return new ctQ(this.value, Q).test(A.semver)
            }
            if (Q = utQ(Q), Q.includePrerelease && (this.value === "<0.0.0-0" || A.value === "<0.0.0-0")) return !1;
            if (!Q.includePrerelease && (this.value.startsWith("<0.0.0") || A.value.startsWith("<0.0.0"))) return !1;
            if (this.operator.startsWith(">") && A.operator.startsWith(">")) return !0;
            if (this.operator.startsWith("<") && A.operator.startsWith("<")) return !0;
            if (this.semver.version === A.semver.version && this.operator.includes("=") && A.operator.includes("=")) return !0;
            if (dm1(this.semver, "<", A.semver, Q) && this.operator.startsWith(">") && A.operator.startsWith("<")) return !0;
            if (dm1(this.semver, ">", A.semver, Q) && this.operator.startsWith("<") && A.operator.startsWith(">")) return !0;
            return !1
        }
    }
    ltQ.exports = $sA;
    var utQ = XsA(),
        {
            safeRe: mtQ,
            t: dtQ
        } = bZA(),
        dm1 = um1(),
        pm1 = hqA(),
        ptQ = aE(),
        ctQ = RM()
});
