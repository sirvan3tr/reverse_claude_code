var BH0 = U((lR2, iR2) => {
    (function() {
        var A, Q, B;
        A = MW(), B = NL(), iR2.exports = Q = function() {
            class G {
                constructor(Z, Y, J) {
                    if (this.parent = Z, this.parent) this.options = this.parent.options, this.stringify = this.parent.stringify;
                    if (Y == null) throw Error("Missing attribute name. " + this.debugInfo(Y));
                    this.name = this.stringify.name(Y), this.value = this.stringify.attValue(J), this.type = A.Attribute, this.isId = !1, this.schemaTypeInfo = null
                }
                clone() {
                    return Object.create(this)
                }
                toString(Z) {
                    return this.options.writer.attribute(this, this.options.writer.filterOptions(Z))
                }
                debugInfo(Z) {
                    if (Z = Z || this.name, Z == null) return "parent: <" + this.parent.name + ">";
                    else return "attribute: {" + Z + "}, parent: <" + this.parent.name + ">"
                }
                isEqualNode(Z) {
                    if (Z.namespaceURI !== this.namespaceURI) return !1;
                    if (Z.prefix !== this.prefix) return !1;
                    if (Z.localName !== this.localName) return !1;
                    if (Z.value !== this.value) return !1;
                    return !0
                }
            }
            return Object.defineProperty(G.prototype, "nodeType", {
                get: function() {
                    return this.type
                }
            }), Object.defineProperty(G.prototype, "ownerElement", {
                get: function() {
                    return this.parent
                }
            }), Object.defineProperty(G.prototype, "textContent", {
                get: function() {
                    return this.value
                },
                set: function(Z) {
                    return this.value = Z || ""
                }
            }), Object.defineProperty(G.prototype, "namespaceURI", {
                get: function() {
                    return ""
                }
            }), Object.defineProperty(G.prototype, "prefix", {
                get: function() {
                    return ""
                }
            }), Object.defineProperty(G.prototype, "localName", {
                get: function() {
                    return this.name
                }
            }), Object.defineProperty(G.prototype, "specified", {
                get: function() {
                    return !0
                }
            }), G
        }.call(this)
    }).call(lR2)
});
