var WJ1 = U((E_2, z_2) => {
    (function() {
        var A, Q, B;
        A = MW(), Q = NL(), z_2.exports = B = class extends Q {
            constructor(Z, Y) {
                super(Z);
                if (Y == null) throw Error("Missing raw text. " + this.debugInfo());
                this.type = A.Raw, this.value = this.stringify.raw(Y)
            }
            clone() {
                return Object.create(this)
            }
            toString(Z) {
                return this.options.writer.raw(this, this.options.writer.filterOptions(Z))
            }
        }
    }).call(E_2)
});
