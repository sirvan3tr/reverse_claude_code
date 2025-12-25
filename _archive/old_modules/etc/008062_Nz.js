var Nz = U((RvZ, bS2) => {
    var kS2 = OHA(),
        ik5 = ["kind", "multi", "resolve", "construct", "instanceOf", "predicate", "represent", "representName", "defaultStyle", "styleAliases"],
        nk5 = ["scalar", "sequence", "mapping"];

    function ak5(A) {
        var Q = {};
        if (A !== null) Object.keys(A).forEach(function(B) {
            A[B].forEach(function(G) {
                Q[String(G)] = B
            })
        });
        return Q
    }

    function ok5(A, Q) {
        if (Q = Q || {}, Object.keys(Q).forEach(function(B) {
                if (ik5.indexOf(B) === -1) throw new kS2('Unknown option "' + B + '" is met in definition of "' + A + '" YAML type.')
            }), this.options = Q, this.tag = A, this.kind = Q.kind || null, this.resolve = Q.resolve || function() {
                return !0
            }, this.construct = Q.construct || function(B) {
                return B
            }, this.instanceOf = Q.instanceOf || null, this.predicate = Q.predicate || null, this.represent = Q.represent || null, this.representName = Q.representName || null, this.defaultStyle = Q.defaultStyle || null, this.multi = Q.multi || !1, this.styleAliases = ak5(Q.styleAliases || null), nk5.indexOf(this.kind) === -1) throw new kS2('Unknown kind "' + this.kind + '" is specified for "' + A + '" YAML type.')
    }
    bS2.exports = ok5
});
