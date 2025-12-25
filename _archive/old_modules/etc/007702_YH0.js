var YH0 = U((k_2, b_2) => {
    (function() {
        var A, Q, B, G, Z, Y, J, X, I, W, K, V, H, D, F, E, z, $ = {}.hasOwnProperty;
        ({
            assign: z
        } = Ib()), A = MW(), I = GJ1(), W = IJ1(), B = QJ1(), G = BJ1(), V = AJ1(), D = WJ1(), F = KJ1(), H = VJ1(), K = GH0(), Z = ZJ1(), Y = JJ1(), J = YJ1(), X = XJ1(), Q = ByA(), b_2.exports = E = class {
            constructor(N) {
                var M, R, j;
                N || (N = {}), this.options = N, R = N.writer || {};
                for (M in R) {
                    if (!$.call(R, M)) continue;
                    j = R[M], this["_" + M] = this[M], this[M] = j
                }
            }
            filterOptions(N) {
                var M, R, j, P, b, S, u, g, s;
                if (N || (N = {}), N = z({}, this.options, N), M = {
                        writer: this
                    }, M.pretty = N.pretty || !1, M.allowEmpty = N.allowEmpty || !1, M.indent = (R = N.indent) != null ? R : "  ", M.newline = (j = N.newline) != null ? j : `
`, M.offset = (P = N.offset) != null ? P : 0, M.width = (b = N.width) != null ? b : 0, M.dontPrettyTextNodes = (S = (u = N.dontPrettyTextNodes) != null ? u : N.dontprettytextnodes) != null ? S : 0, M.spaceBeforeSlash = (g = (s = N.spaceBeforeSlash) != null ? s : N.spacebeforeslash) != null ? g : "", M.spaceBeforeSlash === !0) M.spaceBeforeSlash = " ";
                return M.suppressPrettyCount = 0, M.user = {}, M.state = Q.None, M
            }
            indent(N, M, R) {
                var j;
                if (!M.pretty || M.suppressPrettyCount) return "";
                else if (M.pretty) {
                    if (j = (R || 0) + M.offset + 1, j > 0) return Array(j).join(M.indent)
                }
                return ""
            }
            endline(N, M, R) {
                if (!M.pretty || M.suppressPrettyCount) return "";
                else return M.newline
            }
            attribute(N, M, R) {
                var j;
                if (this.openAttribute(N, M, R), M.pretty && M.width > 0) j = N.name + '="' + N.value + '"';
                else j = " " + N.name + '="' + N.value + '"';
                return this.closeAttribute(N, M, R), j
            }
            cdata(N, M, R) {
                var j;
                return this.openNode(N, M, R), M.state = Q.OpenTag, j = this.indent(N, M, R) + "<![CDATA[", M.state = Q.InsideTag, j += N.value, M.state = Q.CloseTag, j += "]]>" + this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), j
            }
            comment(N, M, R) {
                var j;
                return this.openNode(N, M, R), M.state = Q.OpenTag, j = this.indent(N, M, R) + "<!-- ", M.state = Q.InsideTag, j += N.value, M.state = Q.CloseTag, j += " -->" + this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), j
            }
            declaration(N, M, R) {
                var j;
                if (this.openNode(N, M, R), M.state = Q.OpenTag, j = this.indent(N, M, R) + "<?xml", M.state = Q.InsideTag, j += ' version="' + N.version + '"', N.encoding != null) j += ' encoding="' + N.encoding + '"';
                if (N.standalone != null) j += ' standalone="' + N.standalone + '"';
                return M.state = Q.CloseTag, j += M.spaceBeforeSlash + "?>", j += this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), j
            }
            docType(N, M, R) {
                var j, P, b, S, u;
                if (R || (R = 0), this.openNode(N, M, R), M.state = Q.OpenTag, S = this.indent(N, M, R), S += "<!DOCTYPE " + N.root().name, N.pubID && N.sysID) S += ' PUBLIC "' + N.pubID + '" "' + N.sysID + '"';
                else if (N.sysID) S += ' SYSTEM "' + N.sysID + '"';
                if (N.children.length > 0) {
                    S += " [", S += this.endline(N, M, R), M.state = Q.InsideTag, u = N.children;
                    for (P = 0, b = u.length; P < b; P++) j = u[P], S += this.writeChildNode(j, M, R + 1);
                    M.state = Q.CloseTag, S += "]"
                }
                return M.state = Q.CloseTag, S += M.spaceBeforeSlash + ">", S += this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), S
            }
            element(N, M, R) {
                var j, P, b, S, u, g, s, c, v, d, e, QA, TA, wA, zA, SA, _A, YA, RA;
                if (R || (R = 0), QA = !1, this.openNode(N, M, R), M.state = Q.OpenTag, TA = this.indent(N, M, R) + "<" + N.name, M.pretty && M.width > 0) {
                    c = TA.length, zA = N.attribs;
                    for (e in zA) {
                        if (!$.call(zA, e)) continue;
                        if (j = zA[e], wA = this.attribute(j, M, R), P = wA.length, c + P > M.width) RA = this.indent(N, M, R + 1) + wA, TA += this.endline(N, M, R) + RA, c = RA.length;
                        else RA = " " + wA, TA += RA, c += RA.length
                    }
                } else {
                    SA = N.attribs;
                    for (e in SA) {
                        if (!$.call(SA, e)) continue;
                        j = SA[e], TA += this.attribute(j, M, R)
                    }
                }
                if (S = N.children.length, u = S === 0 ? null : N.children[0], S === 0 || N.children.every(function(EA) {
                        return (EA.type === A.Text || EA.type === A.Raw || EA.type === A.CData) && EA.value === ""
                    }))
                    if (M.allowEmpty) TA += ">", M.state = Q.CloseTag, TA += "</" + N.name + ">" + this.endline(N, M, R);
                    else M.state = Q.CloseTag, TA += M.spaceBeforeSlash + "/>" + this.endline(N, M, R);
                else if (M.pretty && S === 1 && (u.type === A.Text || u.type === A.Raw || u.type === A.CData) && u.value != null) TA += ">", M.state = Q.InsideTag, M.suppressPrettyCount++, QA = !0, TA += this.writeChildNode(u, M, R + 1), M.suppressPrettyCount--, QA = !1, M.state = Q.CloseTag, TA += "</" + N.name + ">" + this.endline(N, M, R);
                else {
                    if (M.dontPrettyTextNodes) {
                        _A = N.children;
                        for (g = 0, v = _A.length; g < v; g++)
                            if (b = _A[g], (b.type === A.Text || b.type === A.Raw || b.type === A.CData) && b.value != null) {
                                M.suppressPrettyCount++, QA = !0;
                                break
                            }
                    }
                    TA += ">" + this.endline(N, M, R), M.state = Q.InsideTag, YA = N.children;
                    for (s = 0, d = YA.length; s < d; s++) b = YA[s], TA += this.writeChildNode(b, M, R + 1);
                    if (M.state = Q.CloseTag, TA += this.indent(N, M, R) + "</" + N.name + ">", QA) M.suppressPrettyCount--;
                    TA += this.endline(N, M, R), M.state = Q.None
                }
                return this.closeNode(N, M, R), TA
            }
            writeChildNode(N, M, R) {
                switch (N.type) {
                    case A.CData:
                        return this.cdata(N, M, R);
                    case A.Comment:
                        return this.comment(N, M, R);
                    case A.Element:
                        return this.element(N, M, R);
                    case A.Raw:
                        return this.raw(N, M, R);
                    case A.Text:
                        return this.text(N, M, R);
                    case A.ProcessingInstruction:
                        return this.processingInstruction(N, M, R);
                    case A.Dummy:
                        return "";
                    case A.Declaration:
                        return this.declaration(N, M, R);
                    case A.DocType:
                        return this.docType(N, M, R);
                    case A.AttributeDeclaration:
                        return this.dtdAttList(N, M, R);
                    case A.ElementDeclaration:
                        return this.dtdElement(N, M, R);
                    case A.EntityDeclaration:
                        return this.dtdEntity(N, M, R);
                    case A.NotationDeclaration:
                        return this.dtdNotation(N, M, R);
                    default:
                        throw Error("Unknown XML node type: " + N.constructor.name)
                }
            }
            processingInstruction(N, M, R) {
                var j;
                if (this.openNode(N, M, R), M.state = Q.OpenTag, j = this.indent(N, M, R) + "<?", M.state = Q.InsideTag, j += N.target, N.value) j += " " + N.value;
                return M.state = Q.CloseTag, j += M.spaceBeforeSlash + "?>", j += this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), j
            }
            raw(N, M, R) {
                var j;
                return this.openNode(N, M, R), M.state = Q.OpenTag, j = this.indent(N, M, R), M.state = Q.InsideTag, j += N.value, M.state = Q.CloseTag, j += this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), j
            }
            text(N, M, R) {
                var j;
                return this.openNode(N, M, R), M.state = Q.OpenTag, j = this.indent(N, M, R), M.state = Q.InsideTag, j += N.value, M.state = Q.CloseTag, j += this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), j
            }
            dtdAttList(N, M, R) {
                var j;
                if (this.openNode(N, M, R), M.state = Q.OpenTag, j = this.indent(N, M, R) + "<!ATTLIST", M.state = Q.InsideTag, j += " " + N.elementName + " " + N.attributeName + " " + N.attributeType, N.defaultValueType !== "#DEFAULT") j += " " + N.defaultValueType;
                if (N.defaultValue) j += ' "' + N.defaultValue + '"';
                return M.state = Q.CloseTag, j += M.spaceBeforeSlash + ">" + this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), j
            }
            dtdElement(N, M, R) {
                var j;
                return this.openNode(N, M, R), M.state = Q.OpenTag, j = this.indent(N, M, R) + "<!ELEMENT", M.state = Q.InsideTag, j += " " + N.name + " " + N.value, M.state = Q.CloseTag, j += M.spaceBeforeSlash + ">" + this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), j
            }
            dtdEntity(N, M, R) {
                var j;
                if (this.openNode(N, M, R), M.state = Q.OpenTag, j = this.indent(N, M, R) + "<!ENTITY", M.state = Q.InsideTag, N.pe) j += " %";
                if (j += " " + N.name, N.value) j += ' "' + N.value + '"';
                else {
                    if (N.pubID && N.sysID) j += ' PUBLIC "' + N.pubID + '" "' + N.sysID + '"';
                    else if (N.sysID) j += ' SYSTEM "' + N.sysID + '"';
                    if (N.nData) j += " NDATA " + N.nData
                }
                return M.state = Q.CloseTag, j += M.spaceBeforeSlash + ">" + this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), j
            }
            dtdNotation(N, M, R) {
                var j;
                if (this.openNode(N, M, R), M.state = Q.OpenTag, j = this.indent(N, M, R) + "<!NOTATION", M.state = Q.InsideTag, j += " " + N.name, N.pubID && N.sysID) j += ' PUBLIC "' + N.pubID + '" "' + N.sysID + '"';
                else if (N.pubID) j += ' PUBLIC "' + N.pubID + '"';
                else if (N.sysID) j += ' SYSTEM "' + N.sysID + '"';
                return M.state = Q.CloseTag, j += M.spaceBeforeSlash + ">" + this.endline(N, M, R), M.state = Q.None, this.closeNode(N, M, R), j
            }
            openNode(N, M, R) {}
            closeNode(N, M, R) {}
            openAttribute(N, M, R) {}
            closeAttribute(N, M, R) {}
        }
    }).call(k_2)
});
