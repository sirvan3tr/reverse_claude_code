var M_2 = U((L_2, O_2) => {
    (function() {
        var A;
        O_2.exports = A = function() {
            class Q {
                constructor(B) {
                    this.nodes = B
                }
                clone() {
                    return this.nodes = null
                }
                item(B) {
                    return this.nodes[B] || null
                }
            }
            return Object.defineProperty(Q.prototype, "length", {
                get: function() {
                    return this.nodes.length || 0
                }
            }), Q
        }.call(this)
    }).call(L_2)
});
