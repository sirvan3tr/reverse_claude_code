var NL = U((T_2, P_2) => {
    (function() {
        var A, Q, B, G, Z, Y, J, X, I, W, K, V, H, D, F, E, z, $, L = {}.hasOwnProperty,
            N = [].splice;
        ({
            isObject: $,
            isFunction: z,
            isEmpty: E,
            getValue: F
        } = Ib()), X = null, B = null, G = null, Z = null, Y = null, H = null, D = null, V = null, J = null, Q = null, K = null, I = null, A = null, P_2.exports = W = function() {
            class M {
                constructor(R) {
                    if (this.parent = R, this.parent) this.options = this.parent.options, this.stringify = this.parent.stringify;
                    if (this.value = null, this.children = [], this.baseURI = null, !X) X = AJ1(), B = QJ1(), G = BJ1(), Z = GJ1(), Y = IJ1(), H = WJ1(), D = KJ1(), V = VJ1(), J = GH0(), Q = MW(), K = M_2(), I = eY1(), A = j_2()
                }
                setParent(R) {
                    var j, P, b, S, u;
                    if (this.parent = R, R) this.options = R.options, this.stringify = R.stringify;
                    S = this.children, u = [];
                    for (P = 0, b = S.length; P < b; P++) j = S[P], u.push(j.setParent(this));
                    return u
                }
                element(R, j, P) {
                    var b, S, u, g, s, c, v, d, e;
                    if (c = null, j === null && P == null)[j, P] = [{}, null];
                    if (j == null) j = {};
                    if (j = F(j), !$(j))[P, j] = [j, P];
                    if (R != null) R = F(R);
                    if (Array.isArray(R))
                        for (u = 0, v = R.length; u < v; u++) S = R[u], c = this.element(S);
                    else if (z(R)) c = this.element(R.apply());
                    else if ($(R))
                        for (s in R) {
                            if (!L.call(R, s)) continue;
                            if (e = R[s], z(e)) e = e.apply();
                            if (!this.options.ignoreDecorators && this.stringify.convertAttKey && s.indexOf(this.stringify.convertAttKey) === 0) c = this.attribute(s.substr(this.stringify.convertAttKey.length), e);
                            else if (!this.options.separateArrayItems && Array.isArray(e) && E(e)) c = this.dummy();
                            else if ($(e) && E(e)) c = this.element(s);
                            else if (!this.options.keepNullNodes && e == null) c = this.dummy();
                            else if (!this.options.separateArrayItems && Array.isArray(e))
                                for (g = 0, d = e.length; g < d; g++) S = e[g], b = {}, b[s] = S, c = this.element(b);
                            else if ($(e))
                                if (!this.options.ignoreDecorators && this.stringify.convertTextKey && s.indexOf(this.stringify.convertTextKey) === 0) c = this.element(e);
                                else c = this.element(s), c.element(e);
                            else c = this.element(s, e)
                        } else if (!this.options.keepNullNodes && P === null) c = this.dummy();
                        else if (!this.options.ignoreDecorators && this.stringify.convertTextKey && R.indexOf(this.stringify.convertTextKey) === 0) c = this.text(P);
                    else if (!this.options.ignoreDecorators && this.stringify.convertCDataKey && R.indexOf(this.stringify.convertCDataKey) === 0) c = this.cdata(P);
                    else if (!this.options.ignoreDecorators && this.stringify.convertCommentKey && R.indexOf(this.stringify.convertCommentKey) === 0) c = this.comment(P);
                    else if (!this.options.ignoreDecorators && this.stringify.convertRawKey && R.indexOf(this.stringify.convertRawKey) === 0) c = this.raw(P);
                    else if (!this.options.ignoreDecorators && this.stringify.convertPIKey && R.indexOf(this.stringify.convertPIKey) === 0) c = this.instruction(R.substr(this.stringify.convertPIKey.length), P);
                    else c = this.node(R, j, P);
                    if (c == null) throw Error("Could not create any elements with: " + R + ". " + this.debugInfo());
                    return c
                }
                insertBefore(R, j, P) {
                    var b, S, u, g, s;
                    if (R != null ? R.type : void 0) {
                        if (u = R, g = j, u.setParent(this), g) S = children.indexOf(g), s = children.splice(S), children.push(u), Array.prototype.push.apply(children, s);
                        else children.push(u);
                        return u
                    } else {
                        if (this.isRoot) throw Error("Cannot insert elements at root level. " + this.debugInfo(R));
                        return S = this.parent.children.indexOf(this), s = this.parent.children.splice(S), b = this.parent.element(R, j, P), Array.prototype.push.apply(this.parent.children, s), b
                    }
                }
                insertAfter(R, j, P) {
                    var b, S, u;
                    if (this.isRoot) throw Error("Cannot insert elements at root level. " + this.debugInfo(R));
                    return S = this.parent.children.indexOf(this), u = this.parent.children.splice(S + 1), b = this.parent.element(R, j, P), Array.prototype.push.apply(this.parent.children, u), b
                }
                remove() {
                    var R, j;
                    if (this.isRoot) throw Error("Cannot remove the root element. " + this.debugInfo());
                    return R = this.parent.children.indexOf(this), N.apply(this.parent.children, [R, R - R + 1].concat(j = [])), this.parent
                }
                node(R, j, P) {
                    var b;
                    if (R != null) R = F(R);
                    if (j || (j = {}), j = F(j), !$(j))[P, j] = [j, P];
                    if (b = new X(this, R, j), P != null) b.text(P);
                    return this.children.push(b), b
                }
                text(R) {
                    var j;
                    if ($(R)) this.element(R);
                    return j = new D(this, R), this.children.push(j), this
                }
                cdata(R) {
                    var j = new B(this, R);
                    return this.children.push(j), this
                }
                comment(R) {
                    var j = new G(this, R);
                    return this.children.push(j), this
                }
                commentBefore(R) {
                    var j, P, b;
                    return P = this.parent.children.indexOf(this), b = this.parent.children.splice(P), j = this.parent.comment(R), Array.prototype.push.apply(this.parent.children, b), this
                }
                commentAfter(R) {
                    var j, P, b;
                    return P = this.parent.children.indexOf(this), b = this.parent.children.splice(P + 1), j = this.parent.comment(R), Array.prototype.push.apply(this.parent.children, b), this
                }
                raw(R) {
                    var j = new H(this, R);
                    return this.children.push(j), this
                }
                dummy() {
                    var R = new J(this);
                    return R
                }
                instruction(R, j) {
                    var P, b, S, u, g;
                    if (R != null) R = F(R);
                    if (j != null) j = F(j);
                    if (Array.isArray(R))
                        for (u = 0, g = R.length; u < g; u++) P = R[u], this.instruction(P);
                    else if ($(R))
                        for (P in R) {
                            if (!L.call(R, P)) continue;
                            b = R[P], this.instruction(P, b)
                        } else {
                            if (z(j)) j = j.apply();
                            S = new V(this, R, j), this.children.push(S)
                        }
                    return this
                }
                instructionBefore(R, j) {
                    var P, b, S;
                    return b = this.parent.children.indexOf(this), S = this.parent.children.splice(b), P = this.parent.instruction(R, j), Array.prototype.push.apply(this.parent.children, S), this
                }
                instructionAfter(R, j) {
                    var P, b, S;
                    return b = this.parent.children.indexOf(this), S = this.parent.children.splice(b + 1), P = this.parent.instruction(R, j), Array.prototype.push.apply(this.parent.children, S), this
                }
                declaration(R, j, P) {
                    var b, S;
                    if (b = this.document(), S = new Z(b, R, j, P), b.children.length === 0) b.children.unshift(S);
                    else if (b.children[0].type === Q.Declaration) b.children[0] = S;
                    else b.children.unshift(S);
                    return b.root() || b
                }
                dtd(R, j) {
                    var P, b, S, u, g, s, c, v, d, e;
                    b = this.document(), S = new Y(b, R, j), d = b.children;
                    for (u = g = 0, c = d.length; g < c; u = ++g)
                        if (P = d[u], P.type === Q.DocType) return b.children[u] = S, S;
                    e = b.children;
                    for (u = s = 0, v = e.length; s < v; u = ++s)
                        if (P = e[u], P.isRoot) return b.children.splice(u, 0, S), S;
                    return b.children.push(S), S
                }
                up() {
                    if (this.isRoot) throw Error("The root node has no parent. Use doc() if you need to get the document object.");
                    return this.parent
                }
                root() {
                    var R = this;
                    while (R)
                        if (R.type === Q.Document) return R.rootObject;
                        else if (R.isRoot) return R;
                    else R = R.parent
                }
                document() {
                    var R = this;
                    while (R)
                        if (R.type === Q.Document) return R;
                        else R = R.parent
                }
                end(R) {
                    return this.document().end(R)
                }
                prev() {
                    var R = this.parent.children.indexOf(this);
                    if (R < 1) throw Error("Already at the first node. " + this.debugInfo());
                    return this.parent.children[R - 1]
                }
                next() {
                    var R = this.parent.children.indexOf(this);
                    if (R === -1 || R === this.parent.children.length - 1) throw Error("Already at the last node. " + this.debugInfo());
                    return this.parent.children[R + 1]
                }
                importDocument(R) {
                    var j, P, b, S, u;
                    if (P = R.root().clone(), P.parent = this, P.isRoot = !1, this.children.push(P), this.type === Q.Document) {
                        if (P.isRoot = !0, P.documentObject = this, this.rootObject = P, this.children) {
                            u = this.children;
                            for (b = 0, S = u.length; b < S; b++)
                                if (j = u[b], j.type === Q.DocType) {
                                    j.name = P.name;
                                    break
                                }
                        }
                    }
                    return this
                }
                debugInfo(R) {
                    var j, P;
                    if (R = R || this.name, R == null && !((j = this.parent) != null ? j.name : void 0)) return "";
                    else if (R == null) return "parent: <" + this.parent.name + ">";
                    else if (!((P = this.parent) != null ? P.name : void 0)) return "node: <" + R + ">";
                    else return "node: <" + R + ">, parent: <" + this.parent.name + ">"
                }
                ele(R, j, P) {
                    return this.element(R, j, P)
                }
                nod(R, j, P) {
                    return this.node(R, j, P)
                }
                txt(R) {
                    return this.text(R)
                }
                dat(R) {
                    return this.cdata(R)
                }
                com(R) {
                    return this.comment(R)
                }
                ins(R, j) {
                    return this.instruction(R, j)
                }
                doc() {
                    return this.document()
                }
                dec(R, j, P) {
                    return this.declaration(R, j, P)
                }
                e(R, j, P) {
                    return this.element(R, j, P)
                }
                n(R, j, P) {
                    return this.node(R, j, P)
                }
                t(R) {
                    return this.text(R)
                }
                d(R) {
                    return this.cdata(R)
                }
                c(R) {
                    return this.comment(R)
                }
                r(R) {
                    return this.raw(R)
                }
                i(R, j) {
                    return this.instruction(R, j)
                }
                u() {
                    return this.up()
                }
                importXMLBuilder(R) {
                    return this.importDocument(R)
                }
                attribute(R, j) {
                    throw Error("attribute() applies to element nodes only.")
                }
                att(R, j) {
                    return this.attribute(R, j)
                }
                a(R, j) {
                    return this.attribute(R, j)
                }
                removeAttribute(R) {
                    throw Error("attribute() applies to element nodes only.")
                }
                replaceChild(R, j) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                removeChild(R) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                appendChild(R) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                hasChildNodes() {
                    return this.children.length !== 0
                }
                cloneNode(R) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                normalize() {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                isSupported(R, j) {
                    return !0
                }
                hasAttributes() {
                    return this.attribs.length !== 0
                }
                compareDocumentPosition(R) {
                    var j, P;
                    if (j = this, j === R) return 0;
                    else if (this.document() !== R.document()) {
                        if (P = A.Disconnected | A.ImplementationSpecific, Math.random() < 0.5) P |= A.Preceding;
                        else P |= A.Following;
                        return P
                    } else if (j.isAncestor(R)) return A.Contains | A.Preceding;
                    else if (j.isDescendant(R)) return A.Contains | A.Following;
                    else if (j.isPreceding(R)) return A.Preceding;
                    else return A.Following
                }
                isSameNode(R) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                lookupPrefix(R) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                isDefaultNamespace(R) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                lookupNamespaceURI(R) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                isEqualNode(R) {
                    var j, P, b;
                    if (R.nodeType !== this.nodeType) return !1;
                    if (R.children.length !== this.children.length) return !1;
                    for (j = P = 0, b = this.children.length - 1; 0 <= b ? P <= b : P >= b; j = 0 <= b ? ++P : --P)
                        if (!this.children[j].isEqualNode(R.children[j])) return !1;
                    return !0
                }
                getFeature(R, j) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                setUserData(R, j, P) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getUserData(R) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                contains(R) {
                    if (!R) return !1;
                    return R === this || this.isDescendant(R)
                }
                isDescendant(R) {
                    var j, P, b, S, u;
                    u = this.children;
                    for (b = 0, S = u.length; b < S; b++) {
                        if (j = u[b], R === j) return !0;
                        if (P = j.isDescendant(R), P) return !0
                    }
                    return !1
                }
                isAncestor(R) {
                    return R.isDescendant(this)
                }
                isPreceding(R) {
                    var j, P;
                    if (j = this.treePosition(R), P = this.treePosition(this), j === -1 || P === -1) return !1;
                    else return j < P
                }
                isFollowing(R) {
                    var j, P;
                    if (j = this.treePosition(R), P = this.treePosition(this), j === -1 || P === -1) return !1;
                    else return j > P
                }
                treePosition(R) {
                    var j, P;
                    if (P = 0, j = !1, this.foreachTreeNode(this.document(), function(b) {
                            if (P++, !j && b === R) return j = !0
                        }), j) return P;
                    else return -1
                }
                foreachTreeNode(R, j) {
                    var P, b, S, u, g;
                    R || (R = this.document()), u = R.children;
                    for (b = 0, S = u.length; b < S; b++)
                        if (P = u[b], g = j(P)) return g;
                        else if (g = this.foreachTreeNode(P, j), g) return g
                }
            }
            return Object.defineProperty(M.prototype, "nodeName", {
                get: function() {
                    return this.name
                }
            }), Object.defineProperty(M.prototype, "nodeType", {
                get: function() {
                    return this.type
                }
            }), Object.defineProperty(M.prototype, "nodeValue", {
                get: function() {
                    return this.value
                }
            }), Object.defineProperty(M.prototype, "parentNode", {
                get: function() {
                    return this.parent
                }
            }), Object.defineProperty(M.prototype, "childNodes", {
                get: function() {
                    if (!this.childNodeList || !this.childNodeList.nodes) this.childNodeList = new K(this.children);
                    return this.childNodeList
                }
            }), Object.defineProperty(M.prototype, "firstChild", {
                get: function() {
                    return this.children[0] || null
                }
            }), Object.defineProperty(M.prototype, "lastChild", {
                get: function() {
                    return this.children[this.children.length - 1] || null
                }
            }), Object.defineProperty(M.prototype, "previousSibling", {
                get: function() {
                    var R = this.parent.children.indexOf(this);
                    return this.parent.children[R - 1] || null
                }
            }), Object.defineProperty(M.prototype, "nextSibling", {
                get: function() {
                    var R = this.parent.children.indexOf(this);
                    return this.parent.children[R + 1] || null
                }
            }), Object.defineProperty(M.prototype, "ownerDocument", {
                get: function() {
                    return this.document() || null
                }
            }), Object.defineProperty(M.prototype, "textContent", {
                get: function() {
                    var R, j, P, b, S;
                    if (this.nodeType === Q.Element || this.nodeType === Q.DocumentFragment) {
                        S = "", b = this.children;
                        for (j = 0, P = b.length; j < P; j++)
                            if (R = b[j], R.textContent) S += R.textContent;
                        return S
                    } else return null
                },
                set: function(R) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), M
        }.call(this)
    }).call(T_2)
});
