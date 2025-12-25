var BI1 = U((gcZ, ob2) => {
    var ep5 = pF(),
        Ac5 = fE0(),
        Bz0 = function(A, Q) {
            var B = A.createDocumentFragment();
            for (var G = 0; G < Q.length; G++) {
                var Z = Q[G],
                    Y = Z instanceof ep5;
                B.appendChild(Y ? Z : A.createTextNode(String(Z)))
            }
            return B
        },
        Qc5 = {
            after: {
                value: function() {
                    var Q = Array.prototype.slice.call(arguments),
                        B = this.parentNode,
                        G = this.nextSibling;
                    if (B === null) return;
                    while (G && Q.some(function(Y) {
                            return Y === G
                        })) G = G.nextSibling;
                    var Z = Bz0(this.doc, Q);
                    B.insertBefore(Z, G)
                }
            },
            before: {
                value: function() {
                    var Q = Array.prototype.slice.call(arguments),
                        B = this.parentNode,
                        G = this.previousSibling;
                    if (B === null) return;
                    while (G && Q.some(function(J) {
                            return J === G
                        })) G = G.previousSibling;
                    var Z = Bz0(this.doc, Q),
                        Y = G ? G.nextSibling : B.firstChild;
                    B.insertBefore(Z, Y)
                }
            },
            remove: {
                value: function() {
                    if (this.parentNode === null) return;
                    if (this.doc) {
                        if (this.doc._preremoveNodeIterators(this), this.rooted) this.doc.mutateRemove(this)
                    }
                    this._remove(), this.parentNode = null
                }
            },
            _remove: {
                value: function() {
                    var Q = this.parentNode;
                    if (Q === null) return;
                    if (Q._childNodes) Q._childNodes.splice(this.index, 1);
                    else if (Q._firstChild === this)
                        if (this._nextSibling === this) Q._firstChild = null;
                        else Q._firstChild = this._nextSibling;
                    Ac5.remove(this), Q.modify()
                }
            },
            replaceWith: {
                value: function() {
                    var Q = Array.prototype.slice.call(arguments),
                        B = this.parentNode,
                        G = this.nextSibling;
                    if (B === null) return;
                    while (G && Q.some(function(Y) {
                            return Y === G
                        })) G = G.nextSibling;
                    var Z = Bz0(this.doc, Q);
                    if (this.parentNode === B) B.replaceChild(Z, this);
                    else B.insertBefore(Z, G)
                }
            }
        };
    ob2.exports = Qc5
});
