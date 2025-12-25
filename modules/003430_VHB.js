var VHB = U((HKG, KHB) => {
    var GLA = Symbol("SemVer ANY");
    class ueA {
        static get ANY() {
            return GLA
        }
        constructor(A, Q) {
            if (Q = YHB(Q), A instanceof ueA)
                if (A.loose === !!Q.loose) return A;
                else A = A.value;
            if (A = A.trim().split(/\s+/).join(" "), Bi1("comparator", A, Q), this.options = Q, this.loose = !!Q.loose, this.parse(A), this.semver === GLA) this.value = "";
            else this.value = this.operator + this.semver.version;
            Bi1("comp", this)
        }
        parse(A) {
            let Q = this.options.loose ? JHB[XHB.COMPARATORLOOSE] : JHB[XHB.COMPARATOR],
                B = A.match(Q);
            if (!B) throw TypeError(`Invalid comparator: ${A}`);
            if (this.operator = B[1] !== void 0 ? B[1] : "", this.operator === "=") this.operator = "";
            if (!B[2]) this.semver = GLA;
            else this.semver = new IHB(B[2], this.options.loose)
        }
        toString() {
            return this.value
        }
        test(A) {
            if (Bi1("Comparator.test", A, this.options.loose), this.semver === GLA || A === GLA) return !0;
            if (typeof A === "string") try {
                A = new IHB(A, this.options)
            } catch (Q) {
                return !1
            }
            return Qi1(A, this.operator, this.semver, this.options)
        }
        intersects(A, Q) {
            if (!(A instanceof ueA)) throw TypeError("a Comparator is required");
            if (this.operator === "") {
                if (this.value === "") return !0;
                return new WHB(A.value, Q).test(this.value)
            } else if (A.operator === "") {
                if (A.value === "") return !0;
                return new WHB(this.value, Q).test(A.semver)
            }
            if (Q = YHB(Q), Q.includePrerelease && (this.value === "<0.0.0-0" || A.value === "<0.0.0-0")) return !1;
            if (!Q.includePrerelease && (this.value.startsWith("<0.0.0") || A.value.startsWith("<0.0.0"))) return !1;
            if (this.operator.startsWith(">") && A.operator.startsWith(">")) return !0;
            if (this.operator.startsWith("<") && A.operator.startsWith("<")) return !0;
            if (this.semver.version === A.semver.version && this.operator.includes("=") && A.operator.includes("=")) return !0;
            if (Qi1(this.semver, "<", A.semver, Q) && this.operator.startsWith(">") && A.operator.startsWith("<")) return !0;
            if (Qi1(this.semver, ">", A.semver, Q) && this.operator.startsWith("<") && A.operator.startsWith(">")) return !0;
            return !1
        }
    }
    KHB.exports = ueA;
    var YHB = veA(),
        {
            safeRe: JHB,
            t: XHB
        } = BLA(),
        Qi1 = ZHB(),
        Bi1 = QLA(),
        IHB = SYA(),
        WHB = Gi1()
});
