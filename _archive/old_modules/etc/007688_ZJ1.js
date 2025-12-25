var ZJ1 = U((Y_2, J_2) => {
    (function() {
        var A, Q, B;
        B = NL(), A = MW(), J_2.exports = Q = class extends B {
            constructor(Z, Y, J, X, I, W) {
                super(Z);
                if (Y == null) throw Error("Missing DTD element name. " + this.debugInfo());
                if (J == null) throw Error("Missing DTD attribute name. " + this.debugInfo(Y));
                if (!X) throw Error("Missing DTD attribute type. " + this.debugInfo(Y));
                if (!I) throw Error("Missing DTD attribute default. " + this.debugInfo(Y));
                if (I.indexOf("#") !== 0) I = "#" + I;
                if (!I.match(/^(#REQUIRED|#IMPLIED|#FIXED|#DEFAULT)$/)) throw Error("Invalid default value type; expected: #REQUIRED, #IMPLIED, #FIXED or #DEFAULT. " + this.debugInfo(Y));
                if (W && !I.match(/^(#FIXED|#DEFAULT)$/)) throw Error("Default value only applies to #FIXED or #DEFAULT. " + this.debugInfo(Y));
                if (this.elementName = this.stringify.name(Y), this.type = A.AttributeDeclaration, this.attributeName = this.stringify.name(J), this.attributeType = this.stringify.dtdAttType(X), W) this.defaultValue = this.stringify.dtdAttDefault(W);
                this.defaultValueType = I
            }
            toString(Z) {
                return this.options.writer.dtdAttList(this, this.options.writer.filterOptions(Z))
            }
        }
    }).call(Y_2)
});
