var YJ1 = U((X_2, I_2) => {
    (function() {
        var A, Q, B, G;
        ({
            isObject: G
        } = Ib()), B = NL(), A = MW(), I_2.exports = Q = function() {
            class Z extends B {
                constructor(Y, J, X, I) {
                    super(Y);
                    if (X == null) throw Error("Missing DTD entity name. " + this.debugInfo(X));
                    if (I == null) throw Error("Missing DTD entity value. " + this.debugInfo(X));
                    if (this.pe = !!J, this.name = this.stringify.name(X), this.type = A.EntityDeclaration, !G(I)) this.value = this.stringify.dtdEntityValue(I), this.internal = !0;
                    else {
                        if (!I.pubID && !I.sysID) throw Error("Public and/or system identifiers are required for an external entity. " + this.debugInfo(X));
                        if (I.pubID && !I.sysID) throw Error("System identifier is required for a public external entity. " + this.debugInfo(X));
                        if (this.internal = !1, I.pubID != null) this.pubID = this.stringify.dtdPubID(I.pubID);
                        if (I.sysID != null) this.sysID = this.stringify.dtdSysID(I.sysID);
                        if (I.nData != null) this.nData = this.stringify.dtdNData(I.nData);
                        if (this.pe && this.nData) throw Error("Notation declaration is not allowed in a parameter entity. " + this.debugInfo(X))
                    }
                }
                toString(Y) {
                    return this.options.writer.dtdEntity(this, this.options.writer.filterOptions(Y))
                }
            }
            return Object.defineProperty(Z.prototype, "publicId", {
                get: function() {
                    return this.pubID
                }
            }), Object.defineProperty(Z.prototype, "systemId", {
                get: function() {
                    return this.sysID
                }
            }), Object.defineProperty(Z.prototype, "notationName", {
                get: function() {
                    return this.nData || null
                }
            }), Object.defineProperty(Z.prototype, "inputEncoding", {
                get: function() {
                    return null
                }
            }), Object.defineProperty(Z.prototype, "xmlEncoding", {
                get: function() {
                    return null
                }
            }), Object.defineProperty(Z.prototype, "xmlVersion", {
                get: function() {
                    return null
                }
            }), Z
        }.call(this)
    }).call(X_2)
});
