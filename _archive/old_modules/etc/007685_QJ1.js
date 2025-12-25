var QJ1 = U((eR2, A_2) => {
    (function() {
        var A, Q, B;
        A = MW(), B = QyA(), A_2.exports = Q = class extends B {
            constructor(Z, Y) {
                super(Z);
                if (Y == null) throw Error("Missing CDATA text. " + this.debugInfo());
                this.name = "#cdata-section", this.type = A.CData, this.value = this.stringify.cdata(Y)
            }
            clone() {
                return Object.create(this)
            }
            toString(Z) {
                return this.options.writer.cdata(this, this.options.writer.filterOptions(Z))
            }
        }
    }).call(eR2)
});
