var QyA = U((sR2, tR2) => {
    (function() {
        var A, Q;
        Q = NL(), tR2.exports = A = function() {
            class B extends Q {
                constructor(G) {
                    super(G);
                    this.value = ""
                }
                clone() {
                    return Object.create(this)
                }
                substringData(G, Z) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                appendData(G) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                insertData(G, Z) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                deleteData(G, Z) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                replaceData(G, Z, Y) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                isEqualNode(G) {
                    if (!super.isEqualNode(G)) return !1;
                    if (G.data !== this.data) return !1;
                    return !0
                }
            }
            return Object.defineProperty(B.prototype, "data", {
                get: function() {
                    return this.value
                },
                set: function(G) {
                    return this.value = G || ""
                }
            }), Object.defineProperty(B.prototype, "length", {
                get: function() {
                    return this.value.length
                }
            }), Object.defineProperty(B.prototype, "textContent", {
                get: function() {
                    return this.value
                },
                set: function(G) {
                    return this.value = G || ""
                }
            }), B
        }.call(this)
    }).call(sR2)
});
