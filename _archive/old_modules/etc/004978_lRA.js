var lRA = U((NhG, OhB) => {
    var iRA = Symbol("SemVer ANY");
    class k21 {
        static get ANY() {
            return iRA
        }
        constructor(A, Q) {
            if (Q = UhB(Q), A instanceof k21)
                if (A.loose === !!Q.loose) return A;
                else A = A.value;
            if (A = A.trim().split(/\s+/).join(" "), k10("comparator", A, Q), this.options = Q, this.loose = !!Q.loose, this.parse(A), this.semver === iRA) this.value = "";
            else this.value = this.operator + this.semver.version;
            k10("comp", this)
        }
        parse(A) {
            let Q = this.options.loose ? whB[qhB.COMPARATORLOOSE] : whB[qhB.COMPARATOR],
                B = A.match(Q);
            if (!B) throw TypeError(`Invalid comparator: ${A}`);
            if (this.operator = B[1] !== void 0 ? B[1] : "", this.operator === "=") this.operator = "";
            if (!B[2]) this.semver = iRA;
            else this.semver = new NhB(B[2], this.options.loose)
        }
        toString() {
            return this.value
        }
        test(A) {
            if (k10("Comparator.test", A, this.options.loose), this.semver === iRA || A === iRA) return !0;
            if (typeof A === "string") try {
                A = new NhB(A, this.options)
            } catch (Q) {
                return !1
            }
            return v10(A, this.operator, this.semver, this.options)
        }
        intersects(A, Q) {
            if (!(A instanceof k21)) throw TypeError("a Comparator is required");
            if (this.operator === "") {
                if (this.value === "") return !0;
                return new LhB(A.value, Q).test(this.value)
            } else if (A.operator === "") {
                if (A.value === "") return !0;
                return new LhB(this.value, Q).test(A.semver)
            }
            if (Q = UhB(Q), Q.includePrerelease && (this.value === "<0.0.0-0" || A.value === "<0.0.0-0")) return !1;
            if (!Q.includePrerelease && (this.value.startsWith("<0.0.0") || A.value.startsWith("<0.0.0"))) return !1;
            if (this.operator.startsWith(">") && A.operator.startsWith(">")) return !0;
            if (this.operator.startsWith("<") && A.operator.startsWith("<")) return !0;
            if (this.semver.version === A.semver.version && this.operator.includes("=") && A.operator.includes("=")) return !0;
            if (v10(this.semver, "<", A.semver, Q) && this.operator.startsWith(">") && A.operator.startsWith("<")) return !0;
            if (v10(this.semver, ">", A.semver, Q) && this.operator.startsWith("<") && A.operator.startsWith(">")) return !0;
            return !1
        }
    }
    OhB.exports = k21;
    var UhB = M21(),
        {
            safeRe: whB,
            t: qhB
        } = iXA(),
        v10 = x10(),
        k10 = dRA(),
        NhB = Zz(),
        LhB = HR()
});
