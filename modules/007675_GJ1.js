var GJ1 = U((G_2, Z_2) => {
    (function() {
        var A, Q, B, G;
        ({
            isObject: G
        } = Ib()), B = NL(), A = MW(), Z_2.exports = Q = class extends B {
            constructor(Y, J, X, I) {
                super(Y);
                if (G(J))({
                    version: J,
                    encoding: X,
                    standalone: I
                } = J);
                if (!J) J = "1.0";
                if (this.type = A.Declaration, this.version = this.stringify.xmlVersion(J), X != null) this.encoding = this.stringify.xmlEncoding(X);
                if (I != null) this.standalone = this.stringify.xmlStandalone(I)
            }
            toString(Y) {
                return this.options.writer.declaration(this, this.options.writer.filterOptions(Y))
            }
        }
    }).call(G_2)
});
