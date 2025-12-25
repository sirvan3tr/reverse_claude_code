var KJ1 = U((C_2, $_2) => {
    (function() {
        var A, Q, B;
        A = MW(), Q = QyA(), $_2.exports = B = function() {
            class G extends Q {
                constructor(Z, Y) {
                    super(Z);
                    if (Y == null) throw Error("Missing element text. " + this.debugInfo());
                    this.name = "#text", this.type = A.Text, this.value = this.stringify.text(Y)
                }
                clone() {
                    return Object.create(this)
                }
                toString(Z) {
                    return this.options.writer.text(this, this.options.writer.filterOptions(Z))
                }
                splitText(Z) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                replaceWholeText(Z) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
            }
            return Object.defineProperty(G.prototype, "isElementContentWhitespace", {
                get: function() {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), Object.defineProperty(G.prototype, "wholeText", {
                get: function() {
                    var Z, Y, J;
                    J = "", Y = this.previousSibling;
                    while (Y) J = Y.data + J, Y = Y.previousSibling;
                    J += this.data, Z = this.nextSibling;
                    while (Z) J = J + Z.data, Z = Z.nextSibling;
                    return J
                }
            }), G
        }.call(this)
    }).call(C_2)
});
