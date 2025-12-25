var gR2 = U((fR2, hR2) => {
    (function() {
        var A;
        hR2.exports = A = function() {
            class Q {
                constructor(B) {
                    this.arr = B || []
                }
                item(B) {
                    return this.arr[B] || null
                }
                contains(B) {
                    return this.arr.indexOf(B) !== -1
                }
            }
            return Object.defineProperty(Q.prototype, "length", {
                get: function() {
                    return this.arr.length
                }
            }), Q
        }.call(this)
    }).call(fR2)
});
