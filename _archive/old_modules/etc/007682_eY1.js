var eY1 = U((nR2, aR2) => {
    (function() {
        var A;
        aR2.exports = A = function() {
            class Q {
                constructor(B) {
                    this.nodes = B
                }
                clone() {
                    return this.nodes = null
                }
                getNamedItem(B) {
                    return this.nodes[B]
                }
                setNamedItem(B) {
                    var G = this.nodes[B.nodeName];
                    return this.nodes[B.nodeName] = B, G || null
                }
                removeNamedItem(B) {
                    var G = this.nodes[B];
                    return delete this.nodes[B], G || null
                }
                item(B) {
                    return this.nodes[Object.keys(this.nodes)[B]] || null
                }
                getNamedItemNS(B, G) {
                    throw Error("This DOM method is not implemented.")
                }
                setNamedItemNS(B) {
                    throw Error("This DOM method is not implemented.")
                }
                removeNamedItemNS(B, G) {
                    throw Error("This DOM method is not implemented.")
                }
            }
            return Object.defineProperty(Q.prototype, "length", {
                get: function() {
                    return Object.keys(this.nodes).length || 0
                }
            }), Q
        }.call(this)
    }).call(nR2)
});
