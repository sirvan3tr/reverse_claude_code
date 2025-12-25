var VJ1 = U((U_2, w_2) => {
    (function() {
        var A, Q, B;
        A = MW(), Q = QyA(), w_2.exports = B = class extends Q {
            constructor(Z, Y, J) {
                super(Z);
                if (Y == null) throw Error("Missing instruction target. " + this.debugInfo());
                if (this.type = A.ProcessingInstruction, this.target = this.stringify.insTarget(Y), this.name = this.target, J) this.value = this.stringify.insValue(J)
            }
            clone() {
                return Object.create(this)
            }
            toString(Z) {
                return this.options.writer.processingInstruction(this, this.options.writer.filterOptions(Z))
            }
            isEqualNode(Z) {
                if (!super.isEqualNode(Z)) return !1;
                if (Z.target !== this.target) return !1;
                return !0
            }
        }
    }).call(U_2)
});
