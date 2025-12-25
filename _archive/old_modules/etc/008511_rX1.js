var rX1 = U((vcZ, xb2) => {
    xb2.exports = Sb2;
    var Pb2 = pF(),
        _p5 = a9A();

    function Sb2() {
        Pb2.call(this), this._firstChild = this._childNodes = null
    }
    Sb2.prototype = Object.create(Pb2.prototype, {
        hasChildNodes: {
            value: function() {
                if (this._childNodes) return this._childNodes.length > 0;
                return this._firstChild !== null
            }
        },
        childNodes: {
            get: function() {
                return this._ensureChildNodes(), this._childNodes
            }
        },
        firstChild: {
            get: function() {
                if (this._childNodes) return this._childNodes.length === 0 ? null : this._childNodes[0];
                return this._firstChild
            }
        },
        lastChild: {
            get: function() {
                var A = this._childNodes,
                    Q;
                if (A) return A.length === 0 ? null : A[A.length - 1];
                if (Q = this._firstChild, Q === null) return null;
                return Q._previousSibling
            }
        },
        _ensureChildNodes: {
            value: function() {
                if (this._childNodes) return;
                var A = this._firstChild,
                    Q = A,
                    B = this._childNodes = new _p5;
                if (A)
                    do B.push(Q), Q = Q._nextSibling; while (Q !== A);
                this._firstChild = null
            }
        },
        removeChildren: {
            value: function() {
                var Q = this.rooted ? this.ownerDocument : null,
                    B = this.firstChild,
                    G;
                while (B !== null) {
                    if (G = B, B = G.nextSibling, Q) Q.mutateRemove(G);
                    G.parentNode = null
                }
                if (this._childNodes) this._childNodes.length = 0;
                else this._firstChild = null;
                this.modify()
            }
        }
    })
});
