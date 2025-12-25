var AJ1 = U((oR2, rR2) => {
    (function() {
        var A, Q, B, G, Z, Y, J, X, I = {}.hasOwnProperty;
        ({
            isObject: X,
            isFunction: J,
            getValue: Y
        } = Ib()), Z = NL(), A = MW(), Q = BH0(), G = eY1(), rR2.exports = B = function() {
            class W extends Z {
                constructor(K, V, H) {
                    var D, F, E, z;
                    super(K);
                    if (V == null) throw Error("Missing element name. " + this.debugInfo());
                    if (this.name = this.stringify.name(V), this.type = A.Element, this.attribs = {}, this.schemaTypeInfo = null, H != null) this.attribute(H);
                    if (K.type === A.Document) {
                        if (this.isRoot = !0, this.documentObject = K, K.rootObject = this, K.children) {
                            z = K.children;
                            for (F = 0, E = z.length; F < E; F++)
                                if (D = z[F], D.type === A.DocType) {
                                    D.name = this.name;
                                    break
                                }
                        }
                    }
                }
                clone() {
                    var K, V, H, D;
                    if (H = Object.create(this), H.isRoot) H.documentObject = null;
                    H.attribs = {}, D = this.attribs;
                    for (V in D) {
                        if (!I.call(D, V)) continue;
                        K = D[V], H.attribs[V] = K.clone()
                    }
                    return H.children = [], this.children.forEach(function(F) {
                        var E = F.clone();
                        return E.parent = H, H.children.push(E)
                    }), H
                }
                attribute(K, V) {
                    var H, D;
                    if (K != null) K = Y(K);
                    if (X(K))
                        for (H in K) {
                            if (!I.call(K, H)) continue;
                            D = K[H], this.attribute(H, D)
                        } else {
                            if (J(V)) V = V.apply();
                            if (this.options.keepNullAttributes && V == null) this.attribs[K] = new Q(this, K, "");
                            else if (V != null) this.attribs[K] = new Q(this, K, V)
                        }
                    return this
                }
                removeAttribute(K) {
                    var V, H, D;
                    if (K == null) throw Error("Missing attribute name. " + this.debugInfo());
                    if (K = Y(K), Array.isArray(K))
                        for (H = 0, D = K.length; H < D; H++) V = K[H], delete this.attribs[V];
                    else delete this.attribs[K];
                    return this
                }
                toString(K) {
                    return this.options.writer.element(this, this.options.writer.filterOptions(K))
                }
                att(K, V) {
                    return this.attribute(K, V)
                }
                a(K, V) {
                    return this.attribute(K, V)
                }
                getAttribute(K) {
                    if (this.attribs.hasOwnProperty(K)) return this.attribs[K].value;
                    else return null
                }
                setAttribute(K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getAttributeNode(K) {
                    if (this.attribs.hasOwnProperty(K)) return this.attribs[K];
                    else return null
                }
                setAttributeNode(K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                removeAttributeNode(K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByTagName(K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getAttributeNS(K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                setAttributeNS(K, V, H) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                removeAttributeNS(K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getAttributeNodeNS(K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                setAttributeNodeNS(K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByTagNameNS(K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                hasAttribute(K) {
                    return this.attribs.hasOwnProperty(K)
                }
                hasAttributeNS(K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                setIdAttribute(K, V) {
                    if (this.attribs.hasOwnProperty(K)) return this.attribs[K].isId;
                    else return V
                }
                setIdAttributeNS(K, V, H) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                setIdAttributeNode(K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByTagName(K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByTagNameNS(K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByClassName(K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                isEqualNode(K) {
                    var V, H, D;
                    if (!super.isEqualNode(K)) return !1;
                    if (K.namespaceURI !== this.namespaceURI) return !1;
                    if (K.prefix !== this.prefix) return !1;
                    if (K.localName !== this.localName) return !1;
                    if (K.attribs.length !== this.attribs.length) return !1;
                    for (V = H = 0, D = this.attribs.length - 1; 0 <= D ? H <= D : H >= D; V = 0 <= D ? ++H : --H)
                        if (!this.attribs[V].isEqualNode(K.attribs[V])) return !1;
                    return !0
                }
            }
            return Object.defineProperty(W.prototype, "tagName", {
                get: function() {
                    return this.name
                }
            }), Object.defineProperty(W.prototype, "namespaceURI", {
                get: function() {
                    return ""
                }
            }), Object.defineProperty(W.prototype, "prefix", {
                get: function() {
                    return ""
                }
            }), Object.defineProperty(W.prototype, "localName", {
                get: function() {
                    return this.name
                }
            }), Object.defineProperty(W.prototype, "id", {
                get: function() {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), Object.defineProperty(W.prototype, "className", {
                get: function() {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), Object.defineProperty(W.prototype, "classList", {
                get: function() {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), Object.defineProperty(W.prototype, "attributes", {
                get: function() {
                    if (!this.attributeMap || !this.attributeMap.nodes) this.attributeMap = new G(this.attribs);
                    return this.attributeMap
                }
            }), W
        }.call(this)
    }).call(oR2)
});
