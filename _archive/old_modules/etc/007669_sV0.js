var sV0 = U((ZS5) => {
    var pM2 = cxA(),
        Jb = pM2.find,
        lxA = pM2.NAMESPACE;

    function lP5(A) {
        return A !== ""
    }

    function iP5(A) {
        return A ? A.split(/[\t\n\f\r ]+/).filter(lP5) : []
    }

    function nP5(A, Q) {
        if (!A.hasOwnProperty(Q)) A[Q] = !0;
        return A
    }

    function bM2(A) {
        if (!A) return [];
        var Q = iP5(A);
        return Object.keys(Q.reduce(nP5, {}))
    }

    function aP5(A) {
        return function(Q) {
            return A && A.indexOf(Q) !== -1
        }
    }

    function nxA(A, Q) {
        for (var B in A)
            if (Object.prototype.hasOwnProperty.call(A, B)) Q[B] = A[B]
    }

    function rw(A, Q) {
        var B = A.prototype;
        if (!(B instanceof Q)) {
            let Z = function() {};
            var G = Z;
            Z.prototype = Q.prototype, Z = new Z, nxA(B, Z), A.prototype = B = Z
        }
        if (B.constructor != A) {
            if (typeof A != "function") console.error("unknown Class:" + A);
            B.constructor = A
        }
    }
    var sw = {},
        tP = sw.ELEMENT_NODE = 1,
        BHA = sw.ATTRIBUTE_NODE = 2,
        cY1 = sw.TEXT_NODE = 3,
        cM2 = sw.CDATA_SECTION_NODE = 4,
        lM2 = sw.ENTITY_REFERENCE_NODE = 5,
        oP5 = sw.ENTITY_NODE = 6,
        iM2 = sw.PROCESSING_INSTRUCTION_NODE = 7,
        nM2 = sw.COMMENT_NODE = 8,
        aM2 = sw.DOCUMENT_NODE = 9,
        oM2 = sw.DOCUMENT_TYPE_NODE = 10,
        Jd = sw.DOCUMENT_FRAGMENT_NODE = 11,
        rP5 = sw.NOTATION_NODE = 12,
        wz = {},
        FD = {},
        POZ = wz.INDEX_SIZE_ERR = (FD[1] = "Index size error", 1),
        SOZ = wz.DOMSTRING_SIZE_ERR = (FD[2] = "DOMString size error", 2),
        ow = wz.HIERARCHY_REQUEST_ERR = (FD[3] = "Hierarchy request error", 3),
        xOZ = wz.WRONG_DOCUMENT_ERR = (FD[4] = "Wrong document", 4),
        yOZ = wz.INVALID_CHARACTER_ERR = (FD[5] = "Invalid character", 5),
        vOZ = wz.NO_DATA_ALLOWED_ERR = (FD[6] = "No data allowed", 6),
        kOZ = wz.NO_MODIFICATION_ALLOWED_ERR = (FD[7] = "No modification allowed", 7),
        rM2 = wz.NOT_FOUND_ERR = (FD[8] = "Not found", 8),
        bOZ = wz.NOT_SUPPORTED_ERR = (FD[9] = "Not supported", 9),
        fM2 = wz.INUSE_ATTRIBUTE_ERR = (FD[10] = "Attribute in use", 10),
        fOZ = wz.INVALID_STATE_ERR = (FD[11] = "Invalid state", 11),
        hOZ = wz.SYNTAX_ERR = (FD[12] = "Syntax error", 12),
        gOZ = wz.INVALID_MODIFICATION_ERR = (FD[13] = "Invalid modification", 13),
        uOZ = wz.NAMESPACE_ERR = (FD[14] = "Invalid namespace", 14),
        mOZ = wz.INVALID_ACCESS_ERR = (FD[15] = "Invalid access", 15);

    function OW(A, Q) {
        if (Q instanceof Error) var B = Q;
        else if (B = this, Error.call(this, FD[A]), this.message = FD[A], Error.captureStackTrace) Error.captureStackTrace(this, OW);
        if (B.code = A, Q) this.message = this.message + ": " + Q;
        return B
    }
    OW.prototype = Error.prototype;
    nxA(wz, OW);

    function Yd() {}
    Yd.prototype = {
        length: 0,
        item: function(A) {
            return A >= 0 && A < this.length ? this[A] : null
        },
        toString: function(A, Q) {
            for (var B = [], G = 0; G < this.length; G++) QHA(this[G], B, A, Q);
            return B.join("")
        },
        filter: function(A) {
            return Array.prototype.filter.call(this, A)
        },
        indexOf: function(A) {
            return Array.prototype.indexOf.call(this, A)
        }
    };

    function GHA(A, Q) {
        this._node = A, this._refresh = Q, pV0(this)
    }

    function pV0(A) {
        var Q = A._node._inc || A._node.ownerDocument._inc;
        if (A._inc !== Q) {
            var B = A._refresh(A._node);
            if (IR2(A, "length", B.length), !A.$$length || B.length < A.$$length) {
                for (var G = B.length; G in A; G++)
                    if (Object.prototype.hasOwnProperty.call(A, G)) delete A[G]
            }
            nxA(B, A), A._inc = Q
        }
    }
    GHA.prototype.item = function(A) {
        return pV0(this), this[A] || null
    };
    rw(GHA, Yd);

    function lY1() {}

    function sM2(A, Q) {
        var B = A.length;
        while (B--)
            if (A[B] === Q) return B
    }

    function hM2(A, Q, B, G) {
        if (G) Q[sM2(Q, G)] = B;
        else Q[Q.length++] = B;
        if (A) {
            B.ownerElement = A;
            var Z = A.ownerDocument;
            if (Z) G && AR2(Z, A, G), sP5(Z, A, B)
        }
    }

    function gM2(A, Q, B) {
        var G = sM2(Q, B);
        if (G >= 0) {
            var Z = Q.length - 1;
            while (G < Z) Q[G] = Q[++G];
            if (Q.length = Z, A) {
                var Y = A.ownerDocument;
                if (Y) AR2(Y, A, B), B.ownerElement = null
            }
        } else throw new OW(rM2, Error(A.tagName + "@" + B))
    }
    lY1.prototype = {
        length: 0,
        item: Yd.prototype.item,
        getNamedItem: function(A) {
            var Q = this.length;
            while (Q--) {
                var B = this[Q];
                if (B.nodeName == A) return B
            }
        },
        setNamedItem: function(A) {
            var Q = A.ownerElement;
            if (Q && Q != this._ownerElement) throw new OW(fM2);
            var B = this.getNamedItem(A.nodeName);
            return hM2(this._ownerElement, this, A, B), B
        },
        setNamedItemNS: function(A) {
            var Q = A.ownerElement,
                B;
            if (Q && Q != this._ownerElement) throw new OW(fM2);
            return B = this.getNamedItemNS(A.namespaceURI, A.localName), hM2(this._ownerElement, this, A, B), B
        },
        removeNamedItem: function(A) {
            var Q = this.getNamedItem(A);
            return gM2(this._ownerElement, this, Q), Q
        },
        removeNamedItemNS: function(A, Q) {
            var B = this.getNamedItemNS(A, Q);
            return gM2(this._ownerElement, this, B), B
        },
        getNamedItemNS: function(A, Q) {
            var B = this.length;
            while (B--) {
                var G = this[B];
                if (G.localName == Q && G.namespaceURI == A) return G
            }
            return null
        }
    };

    function tM2() {}
    tM2.prototype = {
        hasFeature: function(A, Q) {
            return !0
        },
        createDocument: function(A, Q, B) {
            var G = new axA;
            if (G.implementation = this, G.childNodes = new Yd, G.doctype = B || null, B) G.appendChild(B);
            if (Q) {
                var Z = G.createElementNS(A, Q);
                G.appendChild(Z)
            }
            return G
        },
        createDocumentType: function(A, Q, B) {
            var G = new aY1;
            return G.name = A, G.nodeName = A, G.publicId = Q || "", G.systemId = B || "", G
        }
    };

    function tG() {}
    tG.prototype = {
        firstChild: null,
        lastChild: null,
        previousSibling: null,
        nextSibling: null,
        attributes: null,
        parentNode: null,
        childNodes: null,
        ownerDocument: null,
        nodeValue: null,
        namespaceURI: null,
        prefix: null,
        localName: null,
        insertBefore: function(A, Q) {
            return iY1(this, A, Q)
        },
        replaceChild: function(A, Q) {
            if (iY1(this, A, Q, BR2), Q) this.removeChild(Q)
        },
        removeChild: function(A) {
            return QR2(this, A)
        },
        appendChild: function(A) {
            return this.insertBefore(A, null)
        },
        hasChildNodes: function() {
            return this.firstChild != null
        },
        cloneNode: function(A) {
            return dV0(this.ownerDocument || this, this, A)
        },
        normalize: function() {
            var A = this.firstChild;
            while (A) {
                var Q = A.nextSibling;
                if (Q && Q.nodeType == cY1 && A.nodeType == cY1) this.removeChild(Q), A.appendData(Q.data);
                else A.normalize(), A = Q
            }
        },
        isSupported: function(A, Q) {
            return this.ownerDocument.implementation.hasFeature(A, Q)
        },
        hasAttributes: function() {
            return this.attributes.length > 0
        },
        lookupPrefix: function(A) {
            var Q = this;
            while (Q) {
                var B = Q._nsMap;
                if (B) {
                    for (var G in B)
                        if (Object.prototype.hasOwnProperty.call(B, G) && B[G] === A) return G
                }
                Q = Q.nodeType == BHA ? Q.ownerDocument : Q.parentNode
            }
            return null
        },
        lookupNamespaceURI: function(A) {
            var Q = this;
            while (Q) {
                var B = Q._nsMap;
                if (B) {
                    if (Object.prototype.hasOwnProperty.call(B, A)) return B[A]
                }
                Q = Q.nodeType == BHA ? Q.ownerDocument : Q.parentNode
            }
            return null
        },
        isDefaultNamespace: function(A) {
            var Q = this.lookupPrefix(A);
            return Q == null
        }
    };

    function eM2(A) {
        return A == "<" && "&lt;" || A == ">" && "&gt;" || A == "&" && "&amp;" || A == '"' && "&quot;" || "&#" + A.charCodeAt() + ";"
    }
    nxA(sw, tG);
    nxA(sw, tG.prototype);

    function ixA(A, Q) {
        if (Q(A)) return !0;
        if (A = A.firstChild)
            do
                if (ixA(A, Q)) return !0; while (A = A.nextSibling)
    }

    function axA() {
        this.ownerDocument = this
    }

    function sP5(A, Q, B) {
        A && A._inc++;
        var G = B.namespaceURI;
        if (G === lxA.XMLNS) Q._nsMap[B.prefix ? B.localName : ""] = B.value
    }

    function AR2(A, Q, B, G) {
        A && A._inc++;
        var Z = B.namespaceURI;
        if (Z === lxA.XMLNS) delete Q._nsMap[B.prefix ? B.localName : ""]
    }

    function cV0(A, Q, B) {
        if (A && A._inc) {
            A._inc++;
            var G = Q.childNodes;
            if (B) G[G.length++] = B;
            else {
                var Z = Q.firstChild,
                    Y = 0;
                while (Z) G[Y++] = Z, Z = Z.nextSibling;
                G.length = Y, delete G[G.length]
            }
        }
    }

    function QR2(A, Q) {
        var {
            previousSibling: B,
            nextSibling: G
        } = Q;
        if (B) B.nextSibling = G;
        else A.firstChild = G;
        if (G) G.previousSibling = B;
        else A.lastChild = B;
        return Q.parentNode = null, Q.previousSibling = null, Q.nextSibling = null, cV0(A.ownerDocument, A), Q
    }

    function tP5(A) {
        return A && (A.nodeType === tG.DOCUMENT_NODE || A.nodeType === tG.DOCUMENT_FRAGMENT_NODE || A.nodeType === tG.ELEMENT_NODE)
    }

    function eP5(A) {
        return A && (Xb(A) || lV0(A) || Xd(A) || A.nodeType === tG.DOCUMENT_FRAGMENT_NODE || A.nodeType === tG.COMMENT_NODE || A.nodeType === tG.PROCESSING_INSTRUCTION_NODE)
    }

    function Xd(A) {
        return A && A.nodeType === tG.DOCUMENT_TYPE_NODE
    }

    function Xb(A) {
        return A && A.nodeType === tG.ELEMENT_NODE
    }

    function lV0(A) {
        return A && A.nodeType === tG.TEXT_NODE
    }

    function uM2(A, Q) {
        var B = A.childNodes || [];
        if (Jb(B, Xb) || Xd(Q)) return !1;
        var G = Jb(B, Xd);
        return !(Q && G && B.indexOf(G) > B.indexOf(Q))
    }

    function mM2(A, Q) {
        var B = A.childNodes || [];

        function G(Y) {
            return Xb(Y) && Y !== Q
        }
        if (Jb(B, G)) return !1;
        var Z = Jb(B, Xd);
        return !(Q && Z && B.indexOf(Z) > B.indexOf(Q))
    }

    function AS5(A, Q, B) {
        if (!tP5(A)) throw new OW(ow, "Unexpected parent node type " + A.nodeType);
        if (B && B.parentNode !== A) throw new OW(rM2, "child not in parent");
        if (!eP5(Q) || Xd(Q) && A.nodeType !== tG.DOCUMENT_NODE) throw new OW(ow, "Unexpected node type " + Q.nodeType + " for parent node type " + A.nodeType)
    }

    function QS5(A, Q, B) {
        var G = A.childNodes || [],
            Z = Q.childNodes || [];
        if (Q.nodeType === tG.DOCUMENT_FRAGMENT_NODE) {
            var Y = Z.filter(Xb);
            if (Y.length > 1 || Jb(Z, lV0)) throw new OW(ow, "More than one element or text in fragment");
            if (Y.length === 1 && !uM2(A, B)) throw new OW(ow, "Element in fragment can not be inserted before doctype")
        }
        if (Xb(Q)) {
            if (!uM2(A, B)) throw new OW(ow, "Only one element can be added and only after doctype")
        }
        if (Xd(Q)) {
            if (Jb(G, Xd)) throw new OW(ow, "Only one doctype is allowed");
            var J = Jb(G, Xb);
            if (B && G.indexOf(J) < G.indexOf(B)) throw new OW(ow, "Doctype can only be inserted before an element");
            if (!B && J) throw new OW(ow, "Doctype can not be appended since element is present")
        }
    }

    function BR2(A, Q, B) {
        var G = A.childNodes || [],
            Z = Q.childNodes || [];
        if (Q.nodeType === tG.DOCUMENT_FRAGMENT_NODE) {
            var Y = Z.filter(Xb);
            if (Y.length > 1 || Jb(Z, lV0)) throw new OW(ow, "More than one element or text in fragment");
            if (Y.length === 1 && !mM2(A, B)) throw new OW(ow, "Element in fragment can not be inserted before doctype")
        }
        if (Xb(Q)) {
            if (!mM2(A, B)) throw new OW(ow, "Only one element can be added and only after doctype")
        }
        if (Xd(Q)) {
            let I = function(W) {
                return Xd(W) && W !== B
            };
            var X = I;
            if (Jb(G, I)) throw new OW(ow, "Only one doctype is allowed");
            var J = Jb(G, Xb);
            if (B && G.indexOf(J) < G.indexOf(B)) throw new OW(ow, "Doctype can only be inserted before an element")
        }
    }

    function iY1(A, Q, B, G) {
        if (AS5(A, Q, B), A.nodeType === tG.DOCUMENT_NODE)(G || QS5)(A, Q, B);
        var Z = Q.parentNode;
        if (Z) Z.removeChild(Q);
        if (Q.nodeType === Jd) {
            var Y = Q.firstChild;
            if (Y == null) return Q;
            var J = Q.lastChild
        } else Y = J = Q;
        var X = B ? B.previousSibling : A.lastChild;
        if (Y.previousSibling = X, J.nextSibling = B, X) X.nextSibling = Y;
        else A.firstChild = Y;
        if (B == null) A.lastChild = J;
        else B.previousSibling = J;
        do Y.parentNode = A; while (Y !== J && (Y = Y.nextSibling));
        if (cV0(A.ownerDocument || A, A), Q.nodeType == Jd) Q.firstChild = Q.lastChild = null;
        return Q
    }

    function BS5(A, Q) {
        if (Q.parentNode) Q.parentNode.removeChild(Q);
        if (Q.parentNode = A, Q.previousSibling = A.lastChild, Q.nextSibling = null, Q.previousSibling) Q.previousSibling.nextSibling = Q;
        else A.firstChild = Q;
        return A.lastChild = Q, cV0(A.ownerDocument, A, Q), Q
    }
    axA.prototype = {
        nodeName: "#document",
        nodeType: aM2,
        doctype: null,
        documentElement: null,
        _inc: 1,
        insertBefore: function(A, Q) {
            if (A.nodeType == Jd) {
                var B = A.firstChild;
                while (B) {
                    var G = B.nextSibling;
                    this.insertBefore(B, Q), B = G
                }
                return A
            }
            if (iY1(this, A, Q), A.ownerDocument = this, this.documentElement === null && A.nodeType === tP) this.documentElement = A;
            return A
        },
        removeChild: function(A) {
            if (this.documentElement == A) this.documentElement = null;
            return QR2(this, A)
        },
        replaceChild: function(A, Q) {
            if (iY1(this, A, Q, BR2), A.ownerDocument = this, Q) this.removeChild(Q);
            if (Xb(A)) this.documentElement = A
        },
        importNode: function(A, Q) {
            return XR2(this, A, Q)
        },
        getElementById: function(A) {
            var Q = null;
            return ixA(this.documentElement, function(B) {
                if (B.nodeType == tP) {
                    if (B.getAttribute("id") == A) return Q = B, !0
                }
            }), Q
        },
        getElementsByClassName: function(A) {
            var Q = bM2(A);
            return new GHA(this, function(B) {
                var G = [];
                if (Q.length > 0) ixA(B.documentElement, function(Z) {
                    if (Z !== B && Z.nodeType === tP) {
                        var Y = Z.getAttribute("class");
                        if (Y) {
                            var J = A === Y;
                            if (!J) {
                                var X = bM2(Y);
                                J = Q.every(aP5(X))
                            }
                            if (J) G.push(Z)
                        }
                    }
                });
                return G
            })
        },
        createElement: function(A) {
            var Q = new O9A;
            Q.ownerDocument = this, Q.nodeName = A, Q.tagName = A, Q.localName = A, Q.childNodes = new Yd;
            var B = Q.attributes = new lY1;
            return B._ownerElement = Q, Q
        },
        createDocumentFragment: function() {
            var A = new oY1;
            return A.ownerDocument = this, A.childNodes = new Yd, A
        },
        createTextNode: function(A) {
            var Q = new iV0;
            return Q.ownerDocument = this, Q.appendData(A), Q
        },
        createComment: function(A) {
            var Q = new nV0;
            return Q.ownerDocument = this, Q.appendData(A), Q
        },
        createCDATASection: function(A) {
            var Q = new aV0;
            return Q.ownerDocument = this, Q.appendData(A), Q
        },
        createProcessingInstruction: function(A, Q) {
            var B = new rV0;
            return B.ownerDocument = this, B.tagName = B.nodeName = B.target = A, B.nodeValue = B.data = Q, B
        },
        createAttribute: function(A) {
            var Q = new nY1;
            return Q.ownerDocument = this, Q.name = A, Q.nodeName = A, Q.localName = A, Q.specified = !0, Q
        },
        createEntityReference: function(A) {
            var Q = new oV0;
            return Q.ownerDocument = this, Q.nodeName = A, Q
        },
        createElementNS: function(A, Q) {
            var B = new O9A,
                G = Q.split(":"),
                Z = B.attributes = new lY1;
            if (B.childNodes = new Yd, B.ownerDocument = this, B.nodeName = Q, B.tagName = Q, B.namespaceURI = A, G.length == 2) B.prefix = G[0], B.localName = G[1];
            else B.localName = Q;
            return Z._ownerElement = B, B
        },
        createAttributeNS: function(A, Q) {
            var B = new nY1,
                G = Q.split(":");
            if (B.ownerDocument = this, B.nodeName = Q, B.name = Q, B.namespaceURI = A, B.specified = !0, G.length == 2) B.prefix = G[0], B.localName = G[1];
            else B.localName = Q;
            return B
        }
    };
    rw(axA, tG);

    function O9A() {
        this._nsMap = {}
    }
    O9A.prototype = {
        nodeType: tP,
        hasAttribute: function(A) {
            return this.getAttributeNode(A) != null
        },
        getAttribute: function(A) {
            var Q = this.getAttributeNode(A);
            return Q && Q.value || ""
        },
        getAttributeNode: function(A) {
            return this.attributes.getNamedItem(A)
        },
        setAttribute: function(A, Q) {
            var B = this.ownerDocument.createAttribute(A);
            B.value = B.nodeValue = "" + Q, this.setAttributeNode(B)
        },
        removeAttribute: function(A) {
            var Q = this.getAttributeNode(A);
            Q && this.removeAttributeNode(Q)
        },
        appendChild: function(A) {
            if (A.nodeType === Jd) return this.insertBefore(A, null);
            else return BS5(this, A)
        },
        setAttributeNode: function(A) {
            return this.attributes.setNamedItem(A)
        },
        setAttributeNodeNS: function(A) {
            return this.attributes.setNamedItemNS(A)
        },
        removeAttributeNode: function(A) {
            return this.attributes.removeNamedItem(A.nodeName)
        },
        removeAttributeNS: function(A, Q) {
            var B = this.getAttributeNodeNS(A, Q);
            B && this.removeAttributeNode(B)
        },
        hasAttributeNS: function(A, Q) {
            return this.getAttributeNodeNS(A, Q) != null
        },
        getAttributeNS: function(A, Q) {
            var B = this.getAttributeNodeNS(A, Q);
            return B && B.value || ""
        },
        setAttributeNS: function(A, Q, B) {
            var G = this.ownerDocument.createAttributeNS(A, Q);
            G.value = G.nodeValue = "" + B, this.setAttributeNode(G)
        },
        getAttributeNodeNS: function(A, Q) {
            return this.attributes.getNamedItemNS(A, Q)
        },
        getElementsByTagName: function(A) {
            return new GHA(this, function(Q) {
                var B = [];
                return ixA(Q, function(G) {
                    if (G !== Q && G.nodeType == tP && (A === "*" || G.tagName == A)) B.push(G)
                }), B
            })
        },
        getElementsByTagNameNS: function(A, Q) {
            return new GHA(this, function(B) {
                var G = [];
                return ixA(B, function(Z) {
                    if (Z !== B && Z.nodeType === tP && (A === "*" || Z.namespaceURI === A) && (Q === "*" || Z.localName == Q)) G.push(Z)
                }), G
            })
        }
    };
    axA.prototype.getElementsByTagName = O9A.prototype.getElementsByTagName;
    axA.prototype.getElementsByTagNameNS = O9A.prototype.getElementsByTagNameNS;
    rw(O9A, tG);

    function nY1() {}
    nY1.prototype.nodeType = BHA;
    rw(nY1, tG);

    function oxA() {}
    oxA.prototype = {
        data: "",
        substringData: function(A, Q) {
            return this.data.substring(A, A + Q)
        },
        appendData: function(A) {
            A = this.data + A, this.nodeValue = this.data = A, this.length = A.length
        },
        insertData: function(A, Q) {
            this.replaceData(A, 0, Q)
        },
        appendChild: function(A) {
            throw Error(FD[ow])
        },
        deleteData: function(A, Q) {
            this.replaceData(A, Q, "")
        },
        replaceData: function(A, Q, B) {
            var G = this.data.substring(0, A),
                Z = this.data.substring(A + Q);
            B = G + B + Z, this.nodeValue = this.data = B, this.length = B.length
        }
    };
    rw(oxA, tG);

    function iV0() {}
    iV0.prototype = {
        nodeName: "#text",
        nodeType: cY1,
        splitText: function(A) {
            var Q = this.data,
                B = Q.substring(A);
            Q = Q.substring(0, A), this.data = this.nodeValue = Q, this.length = Q.length;
            var G = this.ownerDocument.createTextNode(B);
            if (this.parentNode) this.parentNode.insertBefore(G, this.nextSibling);
            return G
        }
    };
    rw(iV0, oxA);

    function nV0() {}
    nV0.prototype = {
        nodeName: "#comment",
        nodeType: nM2
    };
    rw(nV0, oxA);

    function aV0() {}
    aV0.prototype = {
        nodeName: "#cdata-section",
        nodeType: cM2
    };
    rw(aV0, oxA);

    function aY1() {}
    aY1.prototype.nodeType = oM2;
    rw(aY1, tG);

    function GR2() {}
    GR2.prototype.nodeType = rP5;
    rw(GR2, tG);

    function ZR2() {}
    ZR2.prototype.nodeType = oP5;
    rw(ZR2, tG);

    function oV0() {}
    oV0.prototype.nodeType = lM2;
    rw(oV0, tG);

    function oY1() {}
    oY1.prototype.nodeName = "#document-fragment";
    oY1.prototype.nodeType = Jd;
    rw(oY1, tG);

    function rV0() {}
    rV0.prototype.nodeType = iM2;
    rw(rV0, tG);

    function YR2() {}
    YR2.prototype.serializeToString = function(A, Q, B) {
        return JR2.call(A, Q, B)
    };
    tG.prototype.toString = JR2;

    function JR2(A, Q) {
        var B = [],
            G = this.nodeType == 9 && this.documentElement || this,
            Z = G.prefix,
            Y = G.namespaceURI;
        if (Y && Z == null) {
            var Z = G.lookupPrefix(Y);
            if (Z == null) var J = [{
                namespace: Y,
                prefix: null
            }]
        }
        return QHA(this, B, A, Q, J), B.join("")
    }

    function dM2(A, Q, B) {
        var G = A.prefix || "",
            Z = A.namespaceURI;
        if (!Z) return !1;
        if (G === "xml" && Z === lxA.XML || Z === lxA.XMLNS) return !1;
        var Y = B.length;
        while (Y--) {
            var J = B[Y];
            if (J.prefix === G) return J.namespace !== Z
        }
        return !0
    }

    function mV0(A, Q, B) {
        A.push(" ", Q, '="', B.replace(/[<>&"\t\n\r]/g, eM2), '"')
    }

    function QHA(A, Q, B, G, Z) {
        if (!Z) Z = [];
        if (G)
            if (A = G(A), A) {
                if (typeof A == "string") {
                    Q.push(A);
                    return
                }
            } else return;
        switch (A.nodeType) {
            case tP:
                var Y = A.attributes,
                    J = Y.length,
                    $ = A.firstChild,
                    X = A.tagName;
                B = lxA.isHTML(A.namespaceURI) || B;
                var I = X;
                if (!B && !A.prefix && A.namespaceURI) {
                    var W;
                    for (var K = 0; K < Y.length; K++)
                        if (Y.item(K).name === "xmlns") {
                            W = Y.item(K).value;
                            break
                        } if (!W)
                        for (var V = Z.length - 1; V >= 0; V--) {
                            var H = Z[V];
                            if (H.prefix === "" && H.namespace === A.namespaceURI) {
                                W = H.namespace;
                                break
                            }
                        }
                    if (W !== A.namespaceURI)
                        for (var V = Z.length - 1; V >= 0; V--) {
                            var H = Z[V];
                            if (H.namespace === A.namespaceURI) {
                                if (H.prefix) I = H.prefix + ":" + X;
                                break
                            }
                        }
                }
                Q.push("<", I);
                for (var D = 0; D < J; D++) {
                    var F = Y.item(D);
                    if (F.prefix == "xmlns") Z.push({
                        prefix: F.localName,
                        namespace: F.value
                    });
                    else if (F.nodeName == "xmlns") Z.push({
                        prefix: "",
                        namespace: F.value
                    })
                }
                for (var D = 0; D < J; D++) {
                    var F = Y.item(D);
                    if (dM2(F, B, Z)) {
                        var E = F.prefix || "",
                            z = F.namespaceURI;
                        mV0(Q, E ? "xmlns:" + E : "xmlns", z), Z.push({
                            prefix: E,
                            namespace: z
                        })
                    }
                    QHA(F, Q, B, G, Z)
                }
                if (X === I && dM2(A, B, Z)) {
                    var E = A.prefix || "",
                        z = A.namespaceURI;
                    mV0(Q, E ? "xmlns:" + E : "xmlns", z), Z.push({
                        prefix: E,
                        namespace: z
                    })
                }
                if ($ || B && !/^(?:meta|link|img|br|hr|input)$/i.test(X)) {
                    if (Q.push(">"), B && /^script$/i.test(X))
                        while ($) {
                            if ($.data) Q.push($.data);
                            else QHA($, Q, B, G, Z.slice());
                            $ = $.nextSibling
                        } else
                            while ($) QHA($, Q, B, G, Z.slice()), $ = $.nextSibling;
                    Q.push("</", I, ">")
                } else Q.push("/>");
                return;
            case aM2:
            case Jd:
                var $ = A.firstChild;
                while ($) QHA($, Q, B, G, Z.slice()), $ = $.nextSibling;
                return;
            case BHA:
                return mV0(Q, A.name, A.value);
            case cY1:
                return Q.push(A.data.replace(/[<&>]/g, eM2));
            case cM2:
                return Q.push("<![CDATA[", A.data, "]]>");
            case nM2:
                return Q.push("<!--", A.data, "-->");
            case oM2:
                var {
                    publicId: L, systemId: N
                } = A;
                if (Q.push("<!DOCTYPE ", A.name), L) {
                    if (Q.push(" PUBLIC ", L), N && N != ".") Q.push(" ", N);
                    Q.push(">")
                } else if (N && N != ".") Q.push(" SYSTEM ", N, ">");
                else {
                    var M = A.internalSubset;
                    if (M) Q.push(" [", M, "]");
                    Q.push(">")
                }
                return;
            case iM2:
                return Q.push("<?", A.target, " ", A.data, "?>");
            case lM2:
                return Q.push("&", A.nodeName, ";");
            default:
                Q.push("??", A.nodeName)
        }
    }

    function XR2(A, Q, B) {
        var G;
        switch (Q.nodeType) {
            case tP:
                G = Q.cloneNode(!1), G.ownerDocument = A;
            case Jd:
                break;
            case BHA:
                B = !0;
                break
        }
        if (!G) G = Q.cloneNode(!1);
        if (G.ownerDocument = A, G.parentNode = null, B) {
            var Z = Q.firstChild;
            while (Z) G.appendChild(XR2(A, Z, B)), Z = Z.nextSibling
        }
        return G
    }

    function dV0(A, Q, B) {
        var G = new Q.constructor;
        for (var Z in Q)
            if (Object.prototype.hasOwnProperty.call(Q, Z)) {
                var Y = Q[Z];
                if (typeof Y != "object") {
                    if (Y != G[Z]) G[Z] = Y
                }
            } if (Q.childNodes) G.childNodes = new Yd;
        switch (G.ownerDocument = A, G.nodeType) {
            case tP:
                var J = Q.attributes,
                    X = G.attributes = new lY1,
                    I = J.length;
                X._ownerElement = G;
                for (var W = 0; W < I; W++) G.setAttributeNode(dV0(A, J.item(W), !0));
                break;
            case BHA:
                B = !0
        }
        if (B) {
            var K = Q.firstChild;
            while (K) G.appendChild(dV0(A, K, B)), K = K.nextSibling
        }
        return G
    }

    function IR2(A, Q, B) {
        A[Q] = B
    }
    try {
        if (Object.defineProperty) {
            let A = function(Q) {
                switch (Q.nodeType) {
                    case tP:
                    case Jd:
                        var B = [];
                        Q = Q.firstChild;
                        while (Q) {
                            if (Q.nodeType !== 7 && Q.nodeType !== 8) B.push(A(Q));
                            Q = Q.nextSibling
                        }
                        return B.join("");
                    default:
                        return Q.nodeValue
                }
            };
            GS5 = A, Object.defineProperty(GHA.prototype, "length", {
                get: function() {
                    return pV0(this), this.$$length
                }
            }), Object.defineProperty(tG.prototype, "textContent", {
                get: function() {
                    return A(this)
                },
                set: function(Q) {
                    switch (this.nodeType) {
                        case tP:
                        case Jd:
                            while (this.firstChild) this.removeChild(this.firstChild);
                            if (Q || String(Q)) this.appendChild(this.ownerDocument.createTextNode(Q));
                            break;
                        default:
                            this.data = Q, this.value = Q, this.nodeValue = Q
                    }
                }
            }), IR2 = function(Q, B, G) {
                Q["$$" + B] = G
            }
        }
    } catch (A) {}
    var GS5;
    ZS5.DocumentType = aY1;
    ZS5.DOMException = OW;
    ZS5.DOMImplementation = tM2;
    ZS5.Element = O9A;
    ZS5.Node = tG;
    ZS5.NodeList = Yd;
    ZS5.XMLSerializer = YR2
});
