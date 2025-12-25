var p_2 = U((m_2, d_2) => {
    (function() {
        var A, Q, B, G, Z, Y, J, X, I, W, K, V, H, D, F, E, z, $, L, N, M, R, j, P = {}.hasOwnProperty;
        ({
            isObject: R,
            isFunction: M,
            isPlainObject: j,
            getValue: N
        } = Ib()), A = MW(), V = JH0(), D = AJ1(), G = QJ1(), Z = BJ1(), E = WJ1(), L = KJ1(), F = VJ1(), W = GJ1(), K = IJ1(), Y = ZJ1(), X = YJ1(), J = JJ1(), I = XJ1(), B = BH0(), $ = ZH0(), z = HJ1(), Q = ByA(), d_2.exports = H = class {
            constructor(S, u, g) {
                var s;
                if (this.name = "?xml", this.type = A.Document, S || (S = {}), s = {}, !S.writer) S.writer = new z;
                else if (j(S.writer)) s = S.writer, S.writer = new z;
                this.options = S, this.writer = S.writer, this.writerOptions = this.writer.filterOptions(s), this.stringify = new $(S), this.onDataCallback = u || function() {}, this.onEndCallback = g || function() {}, this.currentNode = null, this.currentLevel = -1, this.openTags = {}, this.documentStarted = !1, this.documentCompleted = !1, this.root = null
            }
            createChildNode(S) {
                var u, g, s, c, v, d, e, QA;
                switch (S.type) {
                    case A.CData:
                        this.cdata(S.value);
                        break;
                    case A.Comment:
                        this.comment(S.value);
                        break;
                    case A.Element:
                        s = {}, e = S.attribs;
                        for (g in e) {
                            if (!P.call(e, g)) continue;
                            u = e[g], s[g] = u.value
                        }
                        this.node(S.name, s);
                        break;
                    case A.Dummy:
                        this.dummy();
                        break;
                    case A.Raw:
                        this.raw(S.value);
                        break;
                    case A.Text:
                        this.text(S.value);
                        break;
                    case A.ProcessingInstruction:
                        this.instruction(S.target, S.value);
                        break;
                    default:
                        throw Error("This XML node type is not supported in a JS object: " + S.constructor.name)
                }
                QA = S.children;
                for (v = 0, d = QA.length; v < d; v++)
                    if (c = QA[v], this.createChildNode(c), c.type === A.Element) this.up();
                return this
            }
            dummy() {
                return this
            }
            node(S, u, g) {
                if (S == null) throw Error("Missing node name.");
                if (this.root && this.currentLevel === -1) throw Error("Document can only have one root node. " + this.debugInfo(S));
                if (this.openCurrent(), S = N(S), u == null) u = {};
                if (u = N(u), !R(u))[g, u] = [u, g];
                if (this.currentNode = new D(this, S, u), this.currentNode.children = !1, this.currentLevel++, this.openTags[this.currentLevel] = this.currentNode, g != null) this.text(g);
                return this
            }
            element(S, u, g) {
                var s, c, v, d, e, QA;
                if (this.currentNode && this.currentNode.type === A.DocType) this.dtdElement(...arguments);
                else if (Array.isArray(S) || R(S) || M(S)) {
                    d = this.options.noValidation, this.options.noValidation = !0, QA = new V(this.options).element("TEMP_ROOT"), QA.element(S), this.options.noValidation = d, e = QA.children;
                    for (c = 0, v = e.length; c < v; c++)
                        if (s = e[c], this.createChildNode(s), s.type === A.Element) this.up()
                } else this.node(S, u, g);
                return this
            }
            attribute(S, u) {
                var g, s;
                if (!this.currentNode || this.currentNode.children) throw Error("att() can only be used immediately after an ele() call in callback mode. " + this.debugInfo(S));
                if (S != null) S = N(S);
                if (R(S))
                    for (g in S) {
                        if (!P.call(S, g)) continue;
                        s = S[g], this.attribute(g, s)
                    } else {
                        if (M(u)) u = u.apply();
                        if (this.options.keepNullAttributes && u == null) this.currentNode.attribs[S] = new B(this, S, "");
                        else if (u != null) this.currentNode.attribs[S] = new B(this, S, u)
                    }
                return this
            }
            text(S) {
                var u;
                return this.openCurrent(), u = new L(this, S), this.onData(this.writer.text(u, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            cdata(S) {
                var u;
                return this.openCurrent(), u = new G(this, S), this.onData(this.writer.cdata(u, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            comment(S) {
                var u;
                return this.openCurrent(), u = new Z(this, S), this.onData(this.writer.comment(u, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            raw(S) {
                var u;
                return this.openCurrent(), u = new E(this, S), this.onData(this.writer.raw(u, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            instruction(S, u) {
                var g, s, c, v, d;
                if (this.openCurrent(), S != null) S = N(S);
                if (u != null) u = N(u);
                if (Array.isArray(S))
                    for (g = 0, v = S.length; g < v; g++) s = S[g], this.instruction(s);
                else if (R(S))
                    for (s in S) {
                        if (!P.call(S, s)) continue;
                        c = S[s], this.instruction(s, c)
                    } else {
                        if (M(u)) u = u.apply();
                        d = new F(this, S, u), this.onData(this.writer.processingInstruction(d, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1)
                    }
                return this
            }
            declaration(S, u, g) {
                var s;
                if (this.openCurrent(), this.documentStarted) throw Error("declaration() must be the first node.");
                return s = new W(this, S, u, g), this.onData(this.writer.declaration(s, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            doctype(S, u, g) {
                if (this.openCurrent(), S == null) throw Error("Missing root node name.");
                if (this.root) throw Error("dtd() must come before the root node.");
                return this.currentNode = new K(this, u, g), this.currentNode.rootNodeName = S, this.currentNode.children = !1, this.currentLevel++, this.openTags[this.currentLevel] = this.currentNode, this
            }
            dtdElement(S, u) {
                var g;
                return this.openCurrent(), g = new J(this, S, u), this.onData(this.writer.dtdElement(g, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            attList(S, u, g, s, c) {
                var v;
                return this.openCurrent(), v = new Y(this, S, u, g, s, c), this.onData(this.writer.dtdAttList(v, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            entity(S, u) {
                var g;
                return this.openCurrent(), g = new X(this, !1, S, u), this.onData(this.writer.dtdEntity(g, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            pEntity(S, u) {
                var g;
                return this.openCurrent(), g = new X(this, !0, S, u), this.onData(this.writer.dtdEntity(g, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            notation(S, u) {
                var g;
                return this.openCurrent(), g = new I(this, S, u), this.onData(this.writer.dtdNotation(g, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1), this
            }
            up() {
                if (this.currentLevel < 0) throw Error("The document node has no parent.");
                if (this.currentNode) {
                    if (this.currentNode.children) this.closeNode(this.currentNode);
                    else this.openNode(this.currentNode);
                    this.currentNode = null
                } else this.closeNode(this.openTags[this.currentLevel]);
                return delete this.openTags[this.currentLevel], this.currentLevel--, this
            }
            end() {
                while (this.currentLevel >= 0) this.up();
                return this.onEnd()
            }
            openCurrent() {
                if (this.currentNode) return this.currentNode.children = !0, this.openNode(this.currentNode)
            }
            openNode(S) {
                var u, g, s, c;
                if (!S.isOpen) {
                    if (!this.root && this.currentLevel === 0 && S.type === A.Element) this.root = S;
                    if (g = "", S.type === A.Element) {
                        this.writerOptions.state = Q.OpenTag, g = this.writer.indent(S, this.writerOptions, this.currentLevel) + "<" + S.name, c = S.attribs;
                        for (s in c) {
                            if (!P.call(c, s)) continue;
                            u = c[s], g += this.writer.attribute(u, this.writerOptions, this.currentLevel)
                        }
                        g += (S.children ? ">" : "/>") + this.writer.endline(S, this.writerOptions, this.currentLevel), this.writerOptions.state = Q.InsideTag
                    } else {
                        if (this.writerOptions.state = Q.OpenTag, g = this.writer.indent(S, this.writerOptions, this.currentLevel) + "<!DOCTYPE " + S.rootNodeName, S.pubID && S.sysID) g += ' PUBLIC "' + S.pubID + '" "' + S.sysID + '"';
                        else if (S.sysID) g += ' SYSTEM "' + S.sysID + '"';
                        if (S.children) g += " [", this.writerOptions.state = Q.InsideTag;
                        else this.writerOptions.state = Q.CloseTag, g += ">";
                        g += this.writer.endline(S, this.writerOptions, this.currentLevel)
                    }
                    return this.onData(g, this.currentLevel), S.isOpen = !0
                }
            }
            closeNode(S) {
                var u;
                if (!S.isClosed) {
                    if (u = "", this.writerOptions.state = Q.CloseTag, S.type === A.Element) u = this.writer.indent(S, this.writerOptions, this.currentLevel) + "</" + S.name + ">" + this.writer.endline(S, this.writerOptions, this.currentLevel);
                    else u = this.writer.indent(S, this.writerOptions, this.currentLevel) + "]>" + this.writer.endline(S, this.writerOptions, this.currentLevel);
                    return this.writerOptions.state = Q.None, this.onData(u, this.currentLevel), S.isClosed = !0
                }
            }
            onData(S, u) {
                return this.documentStarted = !0, this.onDataCallback(S, u + 1)
            }
            onEnd() {
                return this.documentCompleted = !0, this.onEndCallback()
            }
            debugInfo(S) {
                if (S == null) return "";
                else return "node: <" + S + ">"
            }
            ele() {
                return this.element(...arguments)
            }
            nod(S, u, g) {
                return this.node(S, u, g)
            }
            txt(S) {
                return this.text(S)
            }
            dat(S) {
                return this.cdata(S)
            }
            com(S) {
                return this.comment(S)
            }
            ins(S, u) {
                return this.instruction(S, u)
            }
            dec(S, u, g) {
                return this.declaration(S, u, g)
            }
            dtd(S, u, g) {
                return this.doctype(S, u, g)
            }
            e(S, u, g) {
                return this.element(S, u, g)
            }
            n(S, u, g) {
                return this.node(S, u, g)
            }
            t(S) {
                return this.text(S)
            }
            d(S) {
                return this.cdata(S)
            }
            c(S) {
                return this.comment(S)
            }
            r(S) {
                return this.raw(S)
            }
            i(S, u) {
                return this.instruction(S, u)
            }
            att() {
                if (this.currentNode && this.currentNode.type === A.DocType) return this.attList(...arguments);
                else return this.attribute(...arguments)
            }
            a() {
                if (this.currentNode && this.currentNode.type === A.DocType) return this.attList(...arguments);
                else return this.attribute(...arguments)
            }
            ent(S, u) {
                return this.entity(S, u)
            }
            pent(S, u) {
                return this.pEntity(S, u)
            }
            not(S, u) {
                return this.notation(S, u)
            }
        }
    }).call(m_2)
});
