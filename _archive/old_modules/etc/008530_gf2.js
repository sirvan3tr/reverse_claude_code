var gf2 = U((ecZ, hf2) => {
    hf2.exports = ff2;
    var Mz0 = zvA(),
        Rz0 = Nz0(),
        bf2 = jI();

    function Mc5(A, Q, B) {
        if (B) return Rz0.next(A, Q);
        else {
            if (A === Q) return null;
            return Rz0.previous(A, null)
        }
    }

    function vf2(A, Q) {
        for (; Q; Q = Q.parentNode)
            if (A === Q) return !0;
        return !1
    }

    function kf2(A, Q) {
        var B, G;
        B = A._referenceNode, G = A._pointerBeforeReferenceNode;
        while (!0) {
            if (G === Q) G = !G;
            else if (B = Mc5(B, A._root, Q), B === null) return null;
            var Z = A._internalFilter(B);
            if (Z === Mz0.FILTER_ACCEPT) break
        }
        return A._referenceNode = B, A._pointerBeforeReferenceNode = G, B
    }

    function ff2(A, Q, B) {
        if (!A || !A.nodeType) bf2.NotSupportedError();
        this._root = A, this._referenceNode = A, this._pointerBeforeReferenceNode = !0, this._whatToShow = Number(Q) || 0, this._filter = B || null, this._active = !1, A.doc._attachNodeIterator(this)
    }
    Object.defineProperties(ff2.prototype, {
        root: {
            get: function() {
                return this._root
            }
        },
        referenceNode: {
            get: function() {
                return this._referenceNode
            }
        },
        pointerBeforeReferenceNode: {
            get: function() {
                return this._pointerBeforeReferenceNode
            }
        },
        whatToShow: {
            get: function() {
                return this._whatToShow
            }
        },
        filter: {
            get: function() {
                return this._filter
            }
        },
        _internalFilter: {
            value: function(Q) {
                var B, G;
                if (this._active) bf2.InvalidStateError();
                if (!(1 << Q.nodeType - 1 & this._whatToShow)) return Mz0.FILTER_SKIP;
                if (G = this._filter, G === null) B = Mz0.FILTER_ACCEPT;
                else {
                    this._active = !0;
                    try {
                        if (typeof G === "function") B = G(Q);
                        else B = G.acceptNode(Q)
                    } finally {
                        this._active = !1
                    }
                }
                return +B
            }
        },
        _preremove: {
            value: function(Q) {
                if (vf2(Q, this._root)) return;
                if (!vf2(Q, this._referenceNode)) return;
                if (this._pointerBeforeReferenceNode) {
                    var B = Q;
                    while (B.lastChild) B = B.lastChild;
                    if (B = Rz0.next(B, this.root), B) {
                        this._referenceNode = B;
                        return
                    }
                    this._pointerBeforeReferenceNode = !1
                }
                if (Q.previousSibling === null) this._referenceNode = Q.parentNode;
                else {
                    this._referenceNode = Q.previousSibling;
                    var G;
                    for (G = this._referenceNode.lastChild; G; G = this._referenceNode.lastChild) this._referenceNode = G
                }
            }
        },
        nextNode: {
            value: function() {
                return kf2(this, !0)
            }
        },
        previousNode: {
            value: function() {
                return kf2(this, !1)
            }
        },
        detach: {
            value: function() {}
        },
        toString: {
            value: function() {
                return "[object NodeIterator]"
            }
        }
    })
});
