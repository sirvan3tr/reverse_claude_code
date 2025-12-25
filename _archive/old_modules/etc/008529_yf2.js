var yf2 = U((tcZ, xf2) => {
    xf2.exports = Sf2;
    var Oc5 = pF(),
        cF = zvA(),
        _f2 = Nz0(),
        Pf2 = jI(),
        Lz0 = {
            first: "firstChild",
            last: "lastChild",
            next: "firstChild",
            previous: "lastChild"
        },
        Oz0 = {
            first: "nextSibling",
            last: "previousSibling",
            next: "nextSibling",
            previous: "previousSibling"
        };

    function jf2(A, Q) {
        var B, G, Z, Y, J;
        G = A._currentNode[Lz0[Q]];
        while (G !== null) {
            if (Y = A._internalFilter(G), Y === cF.FILTER_ACCEPT) return A._currentNode = G, G;
            if (Y === cF.FILTER_SKIP) {
                if (B = G[Lz0[Q]], B !== null) {
                    G = B;
                    continue
                }
            }
            while (G !== null) {
                if (J = G[Oz0[Q]], J !== null) {
                    G = J;
                    break
                }
                if (Z = G.parentNode, Z === null || Z === A.root || Z === A._currentNode) return null;
                else G = Z
            }
        }
        return null
    }

    function Tf2(A, Q) {
        var B, G, Z;
        if (B = A._currentNode, B === A.root) return null;
        while (!0) {
            Z = B[Oz0[Q]];
            while (Z !== null) {
                if (B = Z, G = A._internalFilter(B), G === cF.FILTER_ACCEPT) return A._currentNode = B, B;
                if (Z = B[Lz0[Q]], G === cF.FILTER_REJECT || Z === null) Z = B[Oz0[Q]]
            }
            if (B = B.parentNode, B === null || B === A.root) return null;
            if (A._internalFilter(B) === cF.FILTER_ACCEPT) return null
        }
    }

    function Sf2(A, Q, B) {
        if (!A || !A.nodeType) Pf2.NotSupportedError();
        this._root = A, this._whatToShow = Number(Q) || 0, this._filter = B || null, this._active = !1, this._currentNode = A
    }
    Object.defineProperties(Sf2.prototype, {
        root: {
            get: function() {
                return this._root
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
        currentNode: {
            get: function() {
                return this._currentNode
            },
            set: function(Q) {
                if (!(Q instanceof Oc5)) throw TypeError("Not a Node");
                this._currentNode = Q
            }
        },
        _internalFilter: {
            value: function(Q) {
                var B, G;
                if (this._active) Pf2.InvalidStateError();
                if (!(1 << Q.nodeType - 1 & this._whatToShow)) return cF.FILTER_SKIP;
                if (G = this._filter, G === null) B = cF.FILTER_ACCEPT;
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
        parentNode: {
            value: function() {
                var Q = this._currentNode;
                while (Q !== this.root) {
                    if (Q = Q.parentNode, Q === null) return null;
                    if (this._internalFilter(Q) === cF.FILTER_ACCEPT) return this._currentNode = Q, Q
                }
                return null
            }
        },
        firstChild: {
            value: function() {
                return jf2(this, "first")
            }
        },
        lastChild: {
            value: function() {
                return jf2(this, "last")
            }
        },
        previousSibling: {
            value: function() {
                return Tf2(this, "previous")
            }
        },
        nextSibling: {
            value: function() {
                return Tf2(this, "next")
            }
        },
        previousNode: {
            value: function() {
                var Q, B, G, Z;
                Q = this._currentNode;
                while (Q !== this._root) {
                    for (G = Q.previousSibling; G; G = Q.previousSibling) {
                        if (Q = G, B = this._internalFilter(Q), B === cF.FILTER_REJECT) continue;
                        for (Z = Q.lastChild; Z; Z = Q.lastChild)
                            if (Q = Z, B = this._internalFilter(Q), B === cF.FILTER_REJECT) break;
                        if (B === cF.FILTER_ACCEPT) return this._currentNode = Q, Q
                    }
                    if (Q === this.root || Q.parentNode === null) return null;
                    if (Q = Q.parentNode, this._internalFilter(Q) === cF.FILTER_ACCEPT) return this._currentNode = Q, Q
                }
                return null
            }
        },
        nextNode: {
            value: function() {
                var Q, B, G, Z;
                Q = this._currentNode, B = cF.FILTER_ACCEPT;
                A: while (!0) {
                    for (G = Q.firstChild; G; G = Q.firstChild)
                        if (Q = G, B = this._internalFilter(Q), B === cF.FILTER_ACCEPT) return this._currentNode = Q, Q;
                        else if (B === cF.FILTER_REJECT) break;
                    for (Z = _f2.nextSkippingChildren(Q, this.root); Z; Z = _f2.nextSkippingChildren(Q, this.root))
                        if (Q = Z, B = this._internalFilter(Q), B === cF.FILTER_ACCEPT) return this._currentNode = Q, Q;
                        else if (B === cF.FILTER_SKIP) continue A;
                    return null
                }
            }
        },
        toString: {
            value: function() {
                return "[object TreeWalker]"
            }
        }
    })
});
