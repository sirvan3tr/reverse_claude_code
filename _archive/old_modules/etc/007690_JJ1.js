var JJ1 = U((W_2, K_2) => {
    (function() {
        var A, Q, B;
        B = NL(), A = MW(), K_2.exports = Q = class extends B {
            constructor(Z, Y, J) {
                super(Z);
                if (Y == null) throw Error("Missing DTD element name. " + this.debugInfo());
                if (!J) J = "(#PCDATA)";
                if (Array.isArray(J)) J = "(" + J.join(",") + ")";
                this.name = this.stringify.name(Y), this.type = A.ElementDeclaration, this.value = this.stringify.dtdElementValue(J)
            }
            toString(Z) {
                return this.options.writer.dtdElement(this, this.options.writer.filterOptions(Z))
            }
        }
    }).call(W_2)
});
