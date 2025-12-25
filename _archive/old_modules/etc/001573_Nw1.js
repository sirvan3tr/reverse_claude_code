function Nw1(A, Q) {
    return Sc(A, new x7.classes.URLSearchParams, Object.assign({
        visitor: function(B, G, Z, Y) {
            if (x7.isNode && o1.isBuffer(B)) return this.append(G, B.toString("base64")), !1;
            return Y.defaultVisitor.apply(this, arguments)
        }
    }, Q))
}
