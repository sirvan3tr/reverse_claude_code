var pF = U((PcZ, Ob2) => {
    Ob2.exports = BX;
    var Lb2 = bE0(),
        aX1 = fE0(),
        Ub2 = hE0(),
        BG = jI();

    function BX() {
        Lb2.call(this), this.parentNode = null, this._nextSibling = this._previousSibling = this, this._index = void 0
    }
    var Zq = BX.ELEMENT_NODE = 1,
        gE0 = BX.ATTRIBUTE_NODE = 2,
        oX1 = BX.TEXT_NODE = 3,
        Lp5 = BX.CDATA_SECTION_NODE = 4,
        Op5 = BX.ENTITY_REFERENCE_NODE = 5,
        uE0 = BX.ENTITY_NODE = 6,
        wb2 = BX.PROCESSING_INSTRUCTION_NODE = 7,
        qb2 = BX.COMMENT_NODE = 8,
        YvA = BX.DOCUMENT_NODE = 9,
        D_ = BX.DOCUMENT_TYPE_NODE = 10,
        ur = BX.DOCUMENT_FRAGMENT_NODE = 11,
        mE0 = BX.NOTATION_NODE = 12,
        dE0 = BX.DOCUMENT_POSITION_DISCONNECTED = 1,
        pE0 = BX.DOCUMENT_POSITION_PRECEDING = 2,
        cE0 = BX.DOCUMENT_POSITION_FOLLOWING = 4,
        Nb2 = BX.DOCUMENT_POSITION_CONTAINS = 8,
        lE0 = BX.DOCUMENT_POSITION_CONTAINED_BY = 16,
        iE0 = BX.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC = 32;
    BX.prototype = Object.create(Lb2.prototype, {
        baseURI: {
            get: BG.nyi
        },
        parentElement: {
            get: function() {
                return this.parentNode && this.parentNode.nodeType === Zq ? this.parentNode : null
            }
        },
        hasChildNodes: {
            value: BG.shouldOverride
        },
        firstChild: {
            get: BG.shouldOverride
        },
        lastChild: {
            get: BG.shouldOverride
        },
        isConnected: {
            get: function() {
                let A = this;
                while (A != null) {
                    if (A.nodeType === BX.DOCUMENT_NODE) return !0;
                    if (A = A.parentNode, A != null && A.nodeType === BX.DOCUMENT_FRAGMENT_NODE) A = A.host
                }
                return !1
            }
        },
        previousSibling: {
            get: function() {
                var A = this.parentNode;
                if (!A) return null;
                if (this === A.firstChild) return null;
                return this._previousSibling
            }
        },
        nextSibling: {
            get: function() {
                var A = this.parentNode,
                    Q = this._nextSibling;
                if (!A) return null;
                if (Q === A.firstChild) return null;
                return Q
            }
        },
        textContent: {
            get: function() {
                return null
            },
            set: function(A) {}
        },
        innerText: {
            get: function() {
                return null
            },
            set: function(A) {}
        },
        _countChildrenOfType: {
            value: function(A) {
                var Q = 0;
                for (var B = this.firstChild; B !== null; B = B.nextSibling)
                    if (B.nodeType === A) Q++;
                return Q
            }
        },
        _ensureInsertValid: {
            value: function(Q, B, G) {
                var Z = this,
                    Y, J;
                if (!Q.nodeType) throw TypeError("not a node");
                switch (Z.nodeType) {
                    case YvA:
                    case ur:
                    case Zq:
                        break;
                    default:
                        BG.HierarchyRequestError()
                }
                if (Q.isAncestor(Z)) BG.HierarchyRequestError();
                if (B !== null || !G) {
                    if (B.parentNode !== Z) BG.NotFoundError()
                }
                switch (Q.nodeType) {
                    case ur:
                    case D_:
                    case Zq:
                    case oX1:
                    case wb2:
                    case qb2:
                        break;
                    default:
                        BG.HierarchyRequestError()
                }
                if (Z.nodeType === YvA) switch (Q.nodeType) {
                    case oX1:
                        BG.HierarchyRequestError();
                        break;
                    case ur:
                        if (Q._countChildrenOfType(oX1) > 0) BG.HierarchyRequestError();
                        switch (Q._countChildrenOfType(Zq)) {
                            case 0:
                                break;
                            case 1:
                                if (B !== null) {
                                    if (G && B.nodeType === D_) BG.HierarchyRequestError();
                                    for (J = B.nextSibling; J !== null; J = J.nextSibling)
                                        if (J.nodeType === D_) BG.HierarchyRequestError()
                                }
                                if (Y = Z._countChildrenOfType(Zq), G) {
                                    if (Y > 0) BG.HierarchyRequestError()
                                } else if (Y > 1 || Y === 1 && B.nodeType !== Zq) BG.HierarchyRequestError();
                                break;
                            default:
                                BG.HierarchyRequestError()
                        }
                        break;
                    case Zq:
                        if (B !== null) {
                            if (G && B.nodeType === D_) BG.HierarchyRequestError();
                            for (J = B.nextSibling; J !== null; J = J.nextSibling)
                                if (J.nodeType === D_) BG.HierarchyRequestError()
                        }
                        if (Y = Z._countChildrenOfType(Zq), G) {
                            if (Y > 0) BG.HierarchyRequestError()
                        } else if (Y > 1 || Y === 1 && B.nodeType !== Zq) BG.HierarchyRequestError();
                        break;
                    case D_:
                        if (B === null) {
                            if (Z._countChildrenOfType(Zq)) BG.HierarchyRequestError()
                        } else
                            for (J = Z.firstChild; J !== null; J = J.nextSibling) {
                                if (J === B) break;
                                if (J.nodeType === Zq) BG.HierarchyRequestError()
                            }
                        if (Y = Z._countChildrenOfType(D_), G) {
                            if (Y > 0) BG.HierarchyRequestError()
                        } else if (Y > 1 || Y === 1 && B.nodeType !== D_) BG.HierarchyRequestError();
                        break
                } else if (Q.nodeType === D_) BG.HierarchyRequestError()
            }
        },
        insertBefore: {
            value: function(Q, B) {
                var G = this;
                G._ensureInsertValid(Q, B, !0);
                var Z = B;
                if (Z === Q) Z = Q.nextSibling;
                return G.doc.adoptNode(Q), Q._insertOrReplace(G, Z, !1), Q
            }
        },
        appendChild: {
            value: function(A) {
                return this.insertBefore(A, null)
            }
        },
        _appendChild: {
            value: function(A) {
                A._insertOrReplace(this, null, !1)
            }
        },
        removeChild: {
            value: function(Q) {
                var B = this;
                if (!Q.nodeType) throw TypeError("not a node");
                if (Q.parentNode !== B) BG.NotFoundError();
                return Q.remove(), Q
            }
        },
        replaceChild: {
            value: function(Q, B) {
                var G = this;
                if (G._ensureInsertValid(Q, B, !1), Q.doc !== G.doc) G.doc.adoptNode(Q);
                return Q._insertOrReplace(G, B, !0), B
            }
        },
        contains: {
            value: function(Q) {
                if (Q === null) return !1;
                if (this === Q) return !0;
                return (this.compareDocumentPosition(Q) & lE0) !== 0
            }
        },
        compareDocumentPosition: {
            value: function(Q) {
                if (this === Q) return 0;
                if (this.doc !== Q.doc || this.rooted !== Q.rooted) return dE0 + iE0;
                var B = [],
                    G = [];
                for (var Z = this; Z !== null; Z = Z.parentNode) B.push(Z);
                for (Z = Q; Z !== null; Z = Z.parentNode) G.push(Z);
                if (B.reverse(), G.reverse(), B[0] !== G[0]) return dE0 + iE0;
                Z = Math.min(B.length, G.length);
                for (var Y = 1; Y < Z; Y++)
                    if (B[Y] !== G[Y])
                        if (B[Y].index < G[Y].index) return cE0;
                        else return pE0;
                if (B.length < G.length) return cE0 + lE0;
                else return pE0 + Nb2
            }
        },
        isSameNode: {
            value: function(Q) {
                return this === Q
            }
        },
        isEqualNode: {
            value: function(Q) {
                if (!Q) return !1;
                if (Q.nodeType !== this.nodeType) return !1;
                if (!this.isEqual(Q)) return !1;
                for (var B = this.firstChild, G = Q.firstChild; B && G; B = B.nextSibling, G = G.nextSibling)
                    if (!B.isEqualNode(G)) return !1;
                return B === null && G === null
            }
        },
        cloneNode: {
            value: function(A) {
                var Q = this.clone();
                if (A)
                    for (var B = this.firstChild; B !== null; B = B.nextSibling) Q._appendChild(B.cloneNode(!0));
                return Q
            }
        },
        lookupPrefix: {
            value: function(Q) {
                var B;
                if (Q === "" || Q === null || Q === void 0) return null;
                switch (this.nodeType) {
                    case Zq:
                        return this._lookupNamespacePrefix(Q, this);
                    case YvA:
                        return B = this.documentElement, B ? B.lookupPrefix(Q) : null;
                    case uE0:
                    case mE0:
                    case ur:
                    case D_:
                        return null;
                    case gE0:
                        return B = this.ownerElement, B ? B.lookupPrefix(Q) : null;
                    default:
                        return B = this.parentElement, B ? B.lookupPrefix(Q) : null
                }
            }
        },
        lookupNamespaceURI: {
            value: function(Q) {
                if (Q === "" || Q === void 0) Q = null;
                var B;
                switch (this.nodeType) {
                    case Zq:
                        return BG.shouldOverride();
                    case YvA:
                        return B = this.documentElement, B ? B.lookupNamespaceURI(Q) : null;
                    case uE0:
                    case mE0:
                    case D_:
                    case ur:
                        return null;
                    case gE0:
                        return B = this.ownerElement, B ? B.lookupNamespaceURI(Q) : null;
                    default:
                        return B = this.parentElement, B ? B.lookupNamespaceURI(Q) : null
                }
            }
        },
        isDefaultNamespace: {
            value: function(Q) {
                if (Q === "" || Q === void 0) Q = null;
                var B = this.lookupNamespaceURI(null);
                return B === Q
            }
        },
        index: {
            get: function() {
                var A = this.parentNode;
                if (this === A.firstChild) return 0;
                var Q = A.childNodes;
                if (this._index === void 0 || Q[this._index] !== this) {
                    for (var B = 0; B < Q.length; B++) Q[B]._index = B;
                    BG.assert(Q[this._index] === this)
                }
                return this._index
            }
        },
        isAncestor: {
            value: function(A) {
                if (this.doc !== A.doc) return !1;
                if (this.rooted !== A.rooted) return !1;
                for (var Q = A; Q; Q = Q.parentNode)
                    if (Q === this) return !0;
                return !1
            }
        },
        ensureSameDoc: {
            value: function(A) {
                if (A.ownerDocument === null) A.ownerDocument = this.doc;
                else if (A.ownerDocument !== this.doc) BG.WrongDocumentError()
            }
        },
        removeChildren: {
            value: BG.shouldOverride
        },
        _insertOrReplace: {
            value: function(Q, B, G) {
                var Z = this,
                    Y, J;
                if (Z.nodeType === ur && Z.rooted) BG.HierarchyRequestError();
                if (Q._childNodes) {
                    if (Y = B === null ? Q._childNodes.length : B.index, Z.parentNode === Q) {
                        var X = Z.index;
                        if (X < Y) Y--
                    }
                }
                if (G) {
                    if (B.rooted) B.doc.mutateRemove(B);
                    B.parentNode = null
                }
                var I = B;
                if (I === null) I = Q.firstChild;
                var W = Z.rooted && Q.rooted;
                if (Z.nodeType === ur) {
                    var K = [0, G ? 1 : 0],
                        V;
                    for (var H = Z.firstChild; H !== null; H = V) V = H.nextSibling, K.push(H), H.parentNode = Q;
                    var D = K.length;
                    if (G) aX1.replace(I, D > 2 ? K[2] : null);
                    else if (D > 2 && I !== null) aX1.insertBefore(K[2], I);
                    if (Q._childNodes) {
                        K[0] = B === null ? Q._childNodes.length : B._index, Q._childNodes.splice.apply(Q._childNodes, K);
                        for (J = 2; J < D; J++) K[J]._index = K[0] + (J - 2)
                    } else if (Q._firstChild === B) {
                        if (D > 2) Q._firstChild = K[2];
                        else if (G) Q._firstChild = null
                    }
                    if (Z._childNodes) Z._childNodes.length = 0;
                    else Z._firstChild = null;
                    if (Q.rooted) {
                        Q.modify();
                        for (J = 2; J < D; J++) Q.doc.mutateInsert(K[J])
                    }
                } else {
                    if (B === Z) return;
                    if (W) Z._remove();
                    else if (Z.parentNode) Z.remove();
                    if (Z.parentNode = Q, G) {
                        if (aX1.replace(I, Z), Q._childNodes) Z._index = Y, Q._childNodes[Y] = Z;
                        else if (Q._firstChild === B) Q._firstChild = Z
                    } else {
                        if (I !== null) aX1.insertBefore(Z, I);
                        if (Q._childNodes) Z._index = Y, Q._childNodes.splice(Y, 0, Z);
                        else if (Q._firstChild === B) Q._firstChild = Z
                    }
                    if (W) Q.modify(), Q.doc.mutateMove(Z);
                    else if (Q.rooted) Q.modify(), Q.doc.mutateInsert(Z)
                }
            }
        },
        lastModTime: {
            get: function() {
                if (!this._lastModTime) this._lastModTime = this.doc.modclock;
                return this._lastModTime
            }
        },
        modify: {
            value: function() {
                if (this.doc.modclock) {
                    var A = ++this.doc.modclock;
                    for (var Q = this; Q; Q = Q.parentElement)
                        if (Q._lastModTime) Q._lastModTime = A
                }
            }
        },
        doc: {
            get: function() {
                return this.ownerDocument || this
            }
        },
        rooted: {
            get: function() {
                return !!this._nid
            }
        },
        normalize: {
            value: function() {
                var A;
                for (var Q = this.firstChild; Q !== null; Q = A) {
                    if (A = Q.nextSibling, Q.normalize) Q.normalize();
                    if (Q.nodeType !== BX.TEXT_NODE) continue;
                    if (Q.nodeValue === "") {
                        this.removeChild(Q);
                        continue
                    }
                    var B = Q.previousSibling;
                    if (B === null) continue;
                    else if (B.nodeType === BX.TEXT_NODE) B.appendData(Q.nodeValue), this.removeChild(Q)
                }
            }
        },
        serialize: {
            value: function() {
                if (this._innerHTML) return this._innerHTML;
                var A = "";
                for (var Q = this.firstChild; Q !== null; Q = Q.nextSibling) A += Ub2.serializeOne(Q, this);
                return A
            }
        },
        outerHTML: {
            get: function() {
                return Ub2.serializeOne(this, {
                    nodeType: 0
                })
            },
            set: BG.nyi
        },
        ELEMENT_NODE: {
            value: Zq
        },
        ATTRIBUTE_NODE: {
            value: gE0
        },
        TEXT_NODE: {
            value: oX1
        },
        CDATA_SECTION_NODE: {
            value: Lp5
        },
        ENTITY_REFERENCE_NODE: {
            value: Op5
        },
        ENTITY_NODE: {
            value: uE0
        },
        PROCESSING_INSTRUCTION_NODE: {
            value: wb2
        },
        COMMENT_NODE: {
            value: qb2
        },
        DOCUMENT_NODE: {
            value: YvA
        },
        DOCUMENT_TYPE_NODE: {
            value: D_
        },
        DOCUMENT_FRAGMENT_NODE: {
            value: ur
        },
        NOTATION_NODE: {
            value: mE0
        },
        DOCUMENT_POSITION_DISCONNECTED: {
            value: dE0
        },
        DOCUMENT_POSITION_PRECEDING: {
            value: pE0
        },
        DOCUMENT_POSITION_FOLLOWING: {
            value: cE0
        },
        DOCUMENT_POSITION_CONTAINS: {
            value: Nb2
        },
        DOCUMENT_POSITION_CONTAINED_BY: {
            value: lE0
        },
        DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC: {
            value: iE0
        }
    })
});
