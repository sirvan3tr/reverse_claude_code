var oHA = U((dcZ, Zf2) => {
    Zf2.exports = dr;
    var Yz0 = sX1(),
        kX = jI(),
        Ub = kX.NAMESPACE,
        ZI1 = rE0(),
        CS = pF(),
        Jz0 = a9A(),
        Gc5 = hE0(),
        GI1 = gb2(),
        aHA = iX1(),
        Zc5 = tE0(),
        Xz0 = QI1(),
        Qf2 = rX1(),
        Yc5 = BI1(),
        Jc5 = Gz0(),
        Bf2 = Zz0(),
        Af2 = Object.create(null);

    function dr(A, Q, B, G) {
        Qf2.call(this), this.nodeType = CS.ELEMENT_NODE, this.ownerDocument = A, this.localName = Q, this.namespaceURI = B, this.prefix = G, this._tagName = void 0, this._attrsByQName = Object.create(null), this._attrsByLName = Object.create(null), this._attrKeys = []
    }

    function Iz0(A, Q) {
        if (A.nodeType === CS.TEXT_NODE) Q.push(A._data);
        else
            for (var B = 0, G = A.childNodes.length; B < G; B++) Iz0(A.childNodes[B], Q)
    }
    dr.prototype = Object.create(Qf2.prototype, {
        isHTML: {
            get: function() {
                return this.namespaceURI === Ub.HTML && this.ownerDocument.isHTML
            }
        },
        tagName: {
            get: function() {
                if (this._tagName === void 0) {
                    var Q;
                    if (this.prefix === null) Q = this.localName;
                    else Q = this.prefix + ":" + this.localName;
                    if (this.isHTML) {
                        var B = Af2[Q];
                        if (!B) Af2[Q] = B = kX.toASCIIUpperCase(Q);
                        Q = B
                    }
                    this._tagName = Q
                }
                return this._tagName
            }
        },
        nodeName: {
            get: function() {
                return this.tagName
            }
        },
        nodeValue: {
            get: function() {
                return null
            },
            set: function() {}
        },
        textContent: {
            get: function() {
                var A = [];
                return Iz0(this, A), A.join("")
            },
            set: function(A) {
                if (this.removeChildren(), A !== null && A !== void 0 && A !== "") this._appendChild(this.ownerDocument.createTextNode(A))
            }
        },
        innerText: {
            get: function() {
                var A = [];
                return Iz0(this, A), A.join("").replace(/[ \t\n\f\r]+/g, " ").trim()
            },
            set: function(A) {
                if (this.removeChildren(), A !== null && A !== void 0 && A !== "") this._appendChild(this.ownerDocument.createTextNode(A))
            }
        },
        innerHTML: {
            get: function() {
                return this.serialize()
            },
            set: kX.nyi
        },
        outerHTML: {
            get: function() {
                return Gc5.serializeOne(this, {
                    nodeType: 0
                })
            },
            set: function(A) {
                var Q = this.ownerDocument,
                    B = this.parentNode;
                if (B === null) return;
                if (B.nodeType === CS.DOCUMENT_NODE) kX.NoModificationAllowedError();
                if (B.nodeType === CS.DOCUMENT_FRAGMENT_NODE) B = B.ownerDocument.createElement("body");
                var G = Q.implementation.mozHTMLParser(Q._address, B);
                G.parse(A === null ? "" : String(A), !0), this.replaceWith(G._asDocumentFragment())
            }
        },
        _insertAdjacent: {
            value: function(Q, B) {
                var G = !1;
                switch (Q) {
                    case "beforebegin":
                        G = !0;
                    case "afterend":
                        var Z = this.parentNode;
                        if (Z === null) return null;
                        return Z.insertBefore(B, G ? this : this.nextSibling);
                    case "afterbegin":
                        G = !0;
                    case "beforeend":
                        return this.insertBefore(B, G ? this.firstChild : null);
                    default:
                        return kX.SyntaxError()
                }
            }
        },
        insertAdjacentElement: {
            value: function(Q, B) {
                if (B.nodeType !== CS.ELEMENT_NODE) throw TypeError("not an element");
                return Q = kX.toASCIILowerCase(String(Q)), this._insertAdjacent(Q, B)
            }
        },
        insertAdjacentText: {
            value: function(Q, B) {
                var G = this.ownerDocument.createTextNode(B);
                Q = kX.toASCIILowerCase(String(Q)), this._insertAdjacent(Q, G)
            }
        },
        insertAdjacentHTML: {
            value: function(Q, B) {
                Q = kX.toASCIILowerCase(String(Q)), B = String(B);
                var G;
                switch (Q) {
                    case "beforebegin":
                    case "afterend":
                        if (G = this.parentNode, G === null || G.nodeType === CS.DOCUMENT_NODE) kX.NoModificationAllowedError();
                        break;
                    case "afterbegin":
                    case "beforeend":
                        G = this;
                        break;
                    default:
                        kX.SyntaxError()
                }
                if (!(G instanceof dr) || G.ownerDocument.isHTML && G.localName === "html" && G.namespaceURI === Ub.HTML) G = G.ownerDocument.createElementNS(Ub.HTML, "body");
                var Z = this.ownerDocument.implementation.mozHTMLParser(this.ownerDocument._address, G);
                Z.parse(B, !0), this._insertAdjacent(Q, Z._asDocumentFragment())
            }
        },
        children: {
            get: function() {
                if (!this._children) this._children = new Gf2(this);
                return this._children
            }
        },
        attributes: {
            get: function() {
                if (!this._attributes) this._attributes = new Kz0(this);
                return this._attributes
            }
        },
        firstElementChild: {
            get: function() {
                for (var A = this.firstChild; A !== null; A = A.nextSibling)
                    if (A.nodeType === CS.ELEMENT_NODE) return A;
                return null
            }
        },
        lastElementChild: {
            get: function() {
                for (var A = this.lastChild; A !== null; A = A.previousSibling)
                    if (A.nodeType === CS.ELEMENT_NODE) return A;
                return null
            }
        },
        childElementCount: {
            get: function() {
                return this.children.length
            }
        },
        nextElement: {
            value: function(A) {
                if (!A) A = this.ownerDocument.documentElement;
                var Q = this.firstElementChild;
                if (!Q) {
                    if (this === A) return null;
                    Q = this.nextElementSibling
                }
                if (Q) return Q;
                for (var B = this.parentElement; B && B !== A; B = B.parentElement)
                    if (Q = B.nextElementSibling, Q) return Q;
                return null
            }
        },
        getElementsByTagName: {
            value: function(Q) {
                var B;
                if (!Q) return new Jz0;
                if (Q === "*") B = function() {
                    return !0
                };
                else if (this.isHTML) B = Xc5(Q);
                else B = Wz0(Q);
                return new GI1(this, B)
            }
        },
        getElementsByTagNameNS: {
            value: function(Q, B) {
                var G;
                if (Q === "*" && B === "*") G = function() {
                    return !0
                };
                else if (Q === "*") G = Wz0(B);
                else if (B === "*") G = Ic5(Q);
                else G = Wc5(Q, B);
                return new GI1(this, G)
            }
        },
        getElementsByClassName: {
            value: function(Q) {
                if (Q = String(Q).trim(), Q === "") {
                    var B = new Jz0;
                    return B
                }
                return Q = Q.split(/[ \t\r\n\f]+/), new GI1(this, Kc5(Q))
            }
        },
        getElementsByName: {
            value: function(Q) {
                return new GI1(this, Vc5(String(Q)))
            }
        },
        clone: {
            value: function() {
                var Q;
                if (this.namespaceURI !== Ub.HTML || this.prefix || !this.ownerDocument.isHTML) Q = this.ownerDocument.createElementNS(this.namespaceURI, this.prefix !== null ? this.prefix + ":" + this.localName : this.localName);
                else Q = this.ownerDocument.createElement(this.localName);
                for (var B = 0, G = this._attrKeys.length; B < G; B++) {
                    var Z = this._attrKeys[B],
                        Y = this._attrsByLName[Z],
                        J = Y.cloneNode();
                    J._setOwnerElement(Q), Q._attrsByLName[Z] = J, Q._addQName(J)
                }
                return Q._attrKeys = this._attrKeys.concat(), Q
            }
        },
        isEqual: {
            value: function(Q) {
                if (this.localName !== Q.localName || this.namespaceURI !== Q.namespaceURI || this.prefix !== Q.prefix || this._numattrs !== Q._numattrs) return !1;
                for (var B = 0, G = this._numattrs; B < G; B++) {
                    var Z = this._attr(B);
                    if (!Q.hasAttributeNS(Z.namespaceURI, Z.localName)) return !1;
                    if (Q.getAttributeNS(Z.namespaceURI, Z.localName) !== Z.value) return !1
                }
                return !0
            }
        },
        _lookupNamespacePrefix: {
            value: function(Q, B) {
                if (this.namespaceURI && this.namespaceURI === Q && this.prefix !== null && B.lookupNamespaceURI(this.prefix) === Q) return this.prefix;
                for (var G = 0, Z = this._numattrs; G < Z; G++) {
                    var Y = this._attr(G);
                    if (Y.prefix === "xmlns" && Y.value === Q && B.lookupNamespaceURI(Y.localName) === Q) return Y.localName
                }
                var J = this.parentElement;
                return J ? J._lookupNamespacePrefix(Q, B) : null
            }
        },
        lookupNamespaceURI: {
            value: function(Q) {
                if (Q === "" || Q === void 0) Q = null;
                if (this.namespaceURI !== null && this.prefix === Q) return this.namespaceURI;
                for (var B = 0, G = this._numattrs; B < G; B++) {
                    var Z = this._attr(B);
                    if (Z.namespaceURI === Ub.XMLNS) {
                        if (Z.prefix === "xmlns" && Z.localName === Q || Q === null && Z.prefix === null && Z.localName === "xmlns") return Z.value || null
                    }
                }
                var Y = this.parentElement;
                return Y ? Y.lookupNamespaceURI(Q) : null
            }
        },
        getAttribute: {
            value: function(Q) {
                var B = this.getAttributeNode(Q);
                return B ? B.value : null
            }
        },
        getAttributeNS: {
            value: function(Q, B) {
                var G = this.getAttributeNodeNS(Q, B);
                return G ? G.value : null
            }
        },
        getAttributeNode: {
            value: function(Q) {
                if (Q = String(Q), /[A-Z]/.test(Q) && this.isHTML) Q = kX.toASCIILowerCase(Q);
                var B = this._attrsByQName[Q];
                if (!B) return null;
                if (Array.isArray(B)) B = B[0];
                return B
            }
        },
        getAttributeNodeNS: {
            value: function(Q, B) {
                Q = Q === void 0 || Q === null ? "" : String(Q), B = String(B);
                var G = this._attrsByLName[Q + "|" + B];
                return G ? G : null
            }
        },
        hasAttribute: {
            value: function(Q) {
                if (Q = String(Q), /[A-Z]/.test(Q) && this.isHTML) Q = kX.toASCIILowerCase(Q);
                return this._attrsByQName[Q] !== void 0
            }
        },
        hasAttributeNS: {
            value: function(Q, B) {
                Q = Q === void 0 || Q === null ? "" : String(Q), B = String(B);
                var G = Q + "|" + B;
                return this._attrsByLName[G] !== void 0
            }
        },
        hasAttributes: {
            value: function() {
                return this._numattrs > 0
            }
        },
        toggleAttribute: {
            value: function(Q, B) {
                if (Q = String(Q), !Yz0.isValidName(Q)) kX.InvalidCharacterError();
                if (/[A-Z]/.test(Q) && this.isHTML) Q = kX.toASCIILowerCase(Q);
                var G = this._attrsByQName[Q];
                if (G === void 0) {
                    if (B === void 0 || B === !0) return this._setAttribute(Q, ""), !0;
                    return !1
                } else {
                    if (B === void 0 || B === !1) return this.removeAttribute(Q), !1;
                    return !0
                }
            }
        },
        _setAttribute: {
            value: function(Q, B) {
                var G = this._attrsByQName[Q],
                    Z;
                if (!G) G = this._newattr(Q), Z = !0;
                else if (Array.isArray(G)) G = G[0];
                if (G.value = B, this._attributes) this._attributes[Q] = G;
                if (Z && this._newattrhook) this._newattrhook(Q, B)
            }
        },
        setAttribute: {
            value: function(Q, B) {
                if (Q = String(Q), !Yz0.isValidName(Q)) kX.InvalidCharacterError();
                if (/[A-Z]/.test(Q) && this.isHTML) Q = kX.toASCIILowerCase(Q);
                this._setAttribute(Q, String(B))
            }
        },
        _setAttributeNS: {
            value: function(Q, B, G) {
                var Z = B.indexOf(":"),
                    Y, J;
                if (Z < 0) Y = null, J = B;
                else Y = B.substring(0, Z), J = B.substring(Z + 1);
                if (Q === "" || Q === void 0) Q = null;
                var X = (Q === null ? "" : Q) + "|" + J,
                    I = this._attrsByLName[X],
                    W;
                if (!I) {
                    if (I = new VvA(this, J, Y, Q), W = !0, this._attrsByLName[X] = I, this._attributes) this._attributes[this._attrKeys.length] = I;
                    this._attrKeys.push(X), this._addQName(I)
                }
                if (I.value = G, W && this._newattrhook) this._newattrhook(B, G)
            }
        },
        setAttributeNS: {
            value: function(Q, B, G) {
                if (Q = Q === null || Q === void 0 || Q === "" ? null : String(Q), B = String(B), !Yz0.isValidQName(B)) kX.InvalidCharacterError();
                var Z = B.indexOf(":"),
                    Y = Z < 0 ? null : B.substring(0, Z);
                if (Y !== null && Q === null || Y === "xml" && Q !== Ub.XML || (B === "xmlns" || Y === "xmlns") && Q !== Ub.XMLNS || Q === Ub.XMLNS && !(B === "xmlns" || Y === "xmlns")) kX.NamespaceError();
                this._setAttributeNS(Q, B, String(G))
            }
        },
        setAttributeNode: {
            value: function(Q) {
                if (Q.ownerElement !== null && Q.ownerElement !== this) throw new aHA(aHA.INUSE_ATTRIBUTE_ERR);
                var B = null,
                    G = this._attrsByQName[Q.name];
                if (G) {
                    if (!Array.isArray(G)) G = [G];
                    if (G.some(function(Z) {
                            return Z === Q
                        })) return Q;
                    else if (Q.ownerElement !== null) throw new aHA(aHA.INUSE_ATTRIBUTE_ERR);
                    G.forEach(function(Z) {
                        this.removeAttributeNode(Z)
                    }, this), B = G[0]
                }
                return this.setAttributeNodeNS(Q), B
            }
        },
        setAttributeNodeNS: {
            value: function(Q) {
                if (Q.ownerElement !== null) throw new aHA(aHA.INUSE_ATTRIBUTE_ERR);
                var B = Q.namespaceURI,
                    G = (B === null ? "" : B) + "|" + Q.localName,
                    Z = this._attrsByLName[G];
                if (Z) this.removeAttributeNode(Z);
                if (Q._setOwnerElement(this), this._attrsByLName[G] = Q, this._attributes) this._attributes[this._attrKeys.length] = Q;
                if (this._attrKeys.push(G), this._addQName(Q), this._newattrhook) this._newattrhook(Q.name, Q.value);
                return Z || null
            }
        },
        removeAttribute: {
            value: function(Q) {
                if (Q = String(Q), /[A-Z]/.test(Q) && this.isHTML) Q = kX.toASCIILowerCase(Q);
                var B = this._attrsByQName[Q];
                if (!B) return;
                if (Array.isArray(B))
                    if (B.length > 2) B = B.shift();
                    else this._attrsByQName[Q] = B[1], B = B[0];
                else this._attrsByQName[Q] = void 0;
                var G = B.namespaceURI,
                    Z = (G === null ? "" : G) + "|" + B.localName;
                this._attrsByLName[Z] = void 0;
                var Y = this._attrKeys.indexOf(Z);
                if (this._attributes) Array.prototype.splice.call(this._attributes, Y, 1), this._attributes[Q] = void 0;
                this._attrKeys.splice(Y, 1);
                var J = B.onchange;
                if (B._setOwnerElement(null), J) J.call(B, this, B.localName, B.value, null);
                if (this.rooted) this.ownerDocument.mutateRemoveAttr(B)
            }
        },
        removeAttributeNS: {
            value: function(Q, B) {
                Q = Q === void 0 || Q === null ? "" : String(Q), B = String(B);
                var G = Q + "|" + B,
                    Z = this._attrsByLName[G];
                if (!Z) return;
                this._attrsByLName[G] = void 0;
                var Y = this._attrKeys.indexOf(G);
                if (this._attributes) Array.prototype.splice.call(this._attributes, Y, 1);
                this._attrKeys.splice(Y, 1), this._removeQName(Z);
                var J = Z.onchange;
                if (Z._setOwnerElement(null), J) J.call(Z, this, Z.localName, Z.value, null);
                if (this.rooted) this.ownerDocument.mutateRemoveAttr(Z)
            }
        },
        removeAttributeNode: {
            value: function(Q) {
                var B = Q.namespaceURI,
                    G = (B === null ? "" : B) + "|" + Q.localName;
                if (this._attrsByLName[G] !== Q) kX.NotFoundError();
                return this.removeAttributeNS(B, Q.localName), Q
            }
        },
        getAttributeNames: {
            value: function() {
                var Q = this;
                return this._attrKeys.map(function(B) {
                    return Q._attrsByLName[B].name
                })
            }
        },
        _getattr: {
            value: function(Q) {
                var B = this._attrsByQName[Q];
                return B ? B.value : null
            }
        },
        _setattr: {
            value: function(Q, B) {
                var G = this._attrsByQName[Q],
                    Z;
                if (!G) G = this._newattr(Q), Z = !0;
                if (G.value = String(B), this._attributes) this._attributes[Q] = G;
                if (Z && this._newattrhook) this._newattrhook(Q, B)
            }
        },
        _newattr: {
            value: function(Q) {
                var B = new VvA(this, Q, null, null),
                    G = "|" + Q;
                if (this._attrsByQName[Q] = B, this._attrsByLName[G] = B, this._attributes) this._attributes[this._attrKeys.length] = B;
                return this._attrKeys.push(G), B
            }
        },
        _addQName: {
            value: function(A) {
                var Q = A.name,
                    B = this._attrsByQName[Q];
                if (!B) this._attrsByQName[Q] = A;
                else if (Array.isArray(B)) B.push(A);
                else this._attrsByQName[Q] = [B, A];
                if (this._attributes) this._attributes[Q] = A
            }
        },
        _removeQName: {
            value: function(A) {
                var Q = A.name,
                    B = this._attrsByQName[Q];
                if (Array.isArray(B)) {
                    var G = B.indexOf(A);
                    if (kX.assert(G !== -1), B.length === 2) {
                        if (this._attrsByQName[Q] = B[1 - G], this._attributes) this._attributes[Q] = this._attrsByQName[Q]
                    } else if (B.splice(G, 1), this._attributes && this._attributes[Q] === A) this._attributes[Q] = B[0]
                } else if (kX.assert(B === A), this._attrsByQName[Q] = void 0, this._attributes) this._attributes[Q] = void 0
            }
        },
        _numattrs: {
            get: function() {
                return this._attrKeys.length
            }
        },
        _attr: {
            value: function(A) {
                return this._attrsByLName[this._attrKeys[A]]
            }
        },
        id: ZI1.property({
            name: "id"
        }),
        className: ZI1.property({
            name: "class"
        }),
        classList: {
            get: function() {
                var A = this;
                if (this._classList) return this._classList;
                var Q = new Zc5(function() {
                    return A.className || ""
                }, function(B) {
                    A.className = B
                });
                return this._classList = Q, Q
            },
            set: function(A) {
                this.className = A
            }
        },
        matches: {
            value: function(A) {
                return Xz0.matches(this, A)
            }
        },
        closest: {
            value: function(A) {
                var Q = this;
                do {
                    if (Q.matches && Q.matches(A)) return Q;
                    Q = Q.parentElement || Q.parentNode
                } while (Q !== null && Q.nodeType === CS.ELEMENT_NODE);
                return null
            }
        },
        querySelector: {
            value: function(A) {
                return Xz0(A, this)[0]
            }
        },
        querySelectorAll: {
            value: function(A) {
                var Q = Xz0(A, this);
                return Q.item ? Q : new Jz0(Q)
            }
        }
    });
    Object.defineProperties(dr.prototype, Yc5);
    Object.defineProperties(dr.prototype, Jc5);
    ZI1.registerChangeHandler(dr, "id", function(A, Q, B, G) {
        if (A.rooted) {
            if (B) A.ownerDocument.delId(B, A);
            if (G) A.ownerDocument.addId(G, A)
        }
    });
    ZI1.registerChangeHandler(dr, "class", function(A, Q, B, G) {
        if (A._classList) A._classList._update()
    });

    function VvA(A, Q, B, G, Z) {
        this.localName = Q, this.prefix = B === null || B === "" ? null : "" + B, this.namespaceURI = G === null || G === "" ? null : "" + G, this.data = Z, this._setOwnerElement(A)
    }
    VvA.prototype = Object.create(Object.prototype, {
        ownerElement: {
            get: function() {
                return this._ownerElement
            }
        },
        _setOwnerElement: {
            value: function(Q) {
                if (this._ownerElement = Q, this.prefix === null && this.namespaceURI === null && Q) this.onchange = Q._attributeChangeHandlers[this.localName];
                else this.onchange = null
            }
        },
        name: {
            get: function() {
                return this.prefix ? this.prefix + ":" + this.localName : this.localName
            }
        },
        specified: {
            get: function() {
                return !0
            }
        },
        value: {
            get: function() {
                return this.data
            },
            set: function(A) {
                var Q = this.data;
                if (A = A === void 0 ? "" : A + "", A === Q) return;
                if (this.data = A, this.ownerElement) {
                    if (this.onchange) this.onchange(this.ownerElement, this.localName, Q, A);
                    if (this.ownerElement.rooted) this.ownerElement.ownerDocument.mutateAttr(this, Q)
                }
            }
        },
        cloneNode: {
            value: function(Q) {
                return new VvA(null, this.localName, this.prefix, this.namespaceURI, this.data)
            }
        },
        nodeType: {
            get: function() {
                return CS.ATTRIBUTE_NODE
            }
        },
        nodeName: {
            get: function() {
                return this.name
            }
        },
        nodeValue: {
            get: function() {
                return this.value
            },
            set: function(A) {
                this.value = A
            }
        },
        textContent: {
            get: function() {
                return this.value
            },
            set: function(A) {
                if (A === null || A === void 0) A = "";
                this.value = A
            }
        },
        innerText: {
            get: function() {
                return this.value
            },
            set: function(A) {
                if (A === null || A === void 0) A = "";
                this.value = A
            }
        }
    });
    dr._Attr = VvA;

    function Kz0(A) {
        Bf2.call(this, A);
        for (var Q in A._attrsByQName) this[Q] = A._attrsByQName[Q];
        for (var B = 0; B < A._attrKeys.length; B++) this[B] = A._attrsByLName[A._attrKeys[B]]
    }
    Kz0.prototype = Object.create(Bf2.prototype, {
        length: {
            get: function() {
                return this.element._attrKeys.length
            },
            set: function() {}
        },
        item: {
            value: function(A) {
                if (A = A >>> 0, A >= this.length) return null;
                return this.element._attrsByLName[this.element._attrKeys[A]]
            }
        }
    });
    if (globalThis.Symbol?.iterator) Kz0.prototype[globalThis.Symbol.iterator] = function() {
        var A = 0,
            Q = this.length,
            B = this;
        return {
            next: function() {
                if (A < Q) return {
                    value: B.item(A++)
                };
                return {
                    done: !0
                }
            }
        }
    };

    function Gf2(A) {
        this.element = A, this.updateCache()
    }
    Gf2.prototype = Object.create(Object.prototype, {
        length: {
            get: function() {
                return this.updateCache(), this.childrenByNumber.length
            }
        },
        item: {
            value: function(Q) {
                return this.updateCache(), this.childrenByNumber[Q] || null
            }
        },
        namedItem: {
            value: function(Q) {
                return this.updateCache(), this.childrenByName[Q] || null
            }
        },
        namedItems: {
            get: function() {
                return this.updateCache(), this.childrenByName
            }
        },
        updateCache: {
            value: function() {
                var Q = /^(a|applet|area|embed|form|frame|frameset|iframe|img|object)$/;
                if (this.lastModTime !== this.element.lastModTime) {
                    this.lastModTime = this.element.lastModTime;
                    var B = this.childrenByNumber && this.childrenByNumber.length || 0;
                    for (var G = 0; G < B; G++) this[G] = void 0;
                    this.childrenByNumber = [], this.childrenByName = Object.create(null);
                    for (var Z = this.element.firstChild; Z !== null; Z = Z.nextSibling)
                        if (Z.nodeType === CS.ELEMENT_NODE) {
                            this[this.childrenByNumber.length] = Z, this.childrenByNumber.push(Z);
                            var Y = Z.getAttribute("id");
                            if (Y && !this.childrenByName[Y]) this.childrenByName[Y] = Z;
                            var J = Z.getAttribute("name");
                            if (J && this.element.namespaceURI === Ub.HTML && Q.test(this.element.localName) && !this.childrenByName[J]) this.childrenByName[Y] = Z
                        }
                }
            }
        }
    });

    function Wz0(A) {
        return function(Q) {
            return Q.localName === A
        }
    }

    function Xc5(A) {
        var Q = kX.toASCIILowerCase(A);
        if (Q === A) return Wz0(A);
        return function(B) {
            return B.isHTML ? B.localName === Q : B.localName === A
        }
    }

    function Ic5(A) {
        return function(Q) {
            return Q.namespaceURI === A
        }
    }

    function Wc5(A, Q) {
        return function(B) {
            return B.namespaceURI === A && B.localName === Q
        }
    }

    function Kc5(A) {
        return function(Q) {
            return A.every(function(B) {
                return Q.classList.contains(B)
            })
        }
    }

    function Vc5(A) {
        return function(Q) {
            if (Q.namespaceURI !== Ub.HTML) return !1;
            return Q.getAttribute("name") === A
        }
    }
});
