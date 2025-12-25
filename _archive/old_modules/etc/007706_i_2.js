var i_2 = U((c_2, l_2) => {
    (function() {
        var A, Q, B, G, Z = {}.hasOwnProperty;
        A = MW(), G = YH0(), Q = ByA(), l_2.exports = B = class extends G {
            constructor(J, X) {
                super(X);
                this.stream = J
            }
            endline(J, X, I) {
                if (J.isLastRootNode && X.state === Q.CloseTag) return "";
                else return super.endline(J, X, I)
            }
            document(J, X) {
                var I, W, K, V, H, D, F, E, z;
                F = J.children;
                for (W = K = 0, H = F.length; K < H; W = ++K) I = F[W], I.isLastRootNode = W === J.children.length - 1;
                X = this.filterOptions(X), E = J.children, z = [];
                for (V = 0, D = E.length; V < D; V++) I = E[V], z.push(this.writeChildNode(I, X, 0));
                return z
            }
            cdata(J, X, I) {
                return this.stream.write(super.cdata(J, X, I))
            }
            comment(J, X, I) {
                return this.stream.write(super.comment(J, X, I))
            }
            declaration(J, X, I) {
                return this.stream.write(super.declaration(J, X, I))
            }
            docType(J, X, I) {
                var W, K, V, H;
                if (I || (I = 0), this.openNode(J, X, I), X.state = Q.OpenTag, this.stream.write(this.indent(J, X, I)), this.stream.write("<!DOCTYPE " + J.root().name), J.pubID && J.sysID) this.stream.write(' PUBLIC "' + J.pubID + '" "' + J.sysID + '"');
                else if (J.sysID) this.stream.write(' SYSTEM "' + J.sysID + '"');
                if (J.children.length > 0) {
                    this.stream.write(" ["), this.stream.write(this.endline(J, X, I)), X.state = Q.InsideTag, H = J.children;
                    for (K = 0, V = H.length; K < V; K++) W = H[K], this.writeChildNode(W, X, I + 1);
                    X.state = Q.CloseTag, this.stream.write("]")
                }
                return X.state = Q.CloseTag, this.stream.write(X.spaceBeforeSlash + ">"), this.stream.write(this.endline(J, X, I)), X.state = Q.None, this.closeNode(J, X, I)
            }
            element(J, X, I) {
                var W, K, V, H, D, F, E, z, $, L, N, M, R, j, P, b;
                if (I || (I = 0), this.openNode(J, X, I), X.state = Q.OpenTag, N = this.indent(J, X, I) + "<" + J.name, X.pretty && X.width > 0) {
                    E = N.length, R = J.attribs;
                    for ($ in R) {
                        if (!Z.call(R, $)) continue;
                        if (W = R[$], M = this.attribute(W, X, I), K = M.length, E + K > X.width) b = this.indent(J, X, I + 1) + M, N += this.endline(J, X, I) + b, E = b.length;
                        else b = " " + M, N += b, E += b.length
                    }
                } else {
                    j = J.attribs;
                    for ($ in j) {
                        if (!Z.call(j, $)) continue;
                        W = j[$], N += this.attribute(W, X, I)
                    }
                }
                if (this.stream.write(N), H = J.children.length, D = H === 0 ? null : J.children[0], H === 0 || J.children.every(function(S) {
                        return (S.type === A.Text || S.type === A.Raw || S.type === A.CData) && S.value === ""
                    }))
                    if (X.allowEmpty) this.stream.write(">"), X.state = Q.CloseTag, this.stream.write("</" + J.name + ">");
                    else X.state = Q.CloseTag, this.stream.write(X.spaceBeforeSlash + "/>");
                else if (X.pretty && H === 1 && (D.type === A.Text || D.type === A.Raw || D.type === A.CData) && D.value != null) this.stream.write(">"), X.state = Q.InsideTag, X.suppressPrettyCount++, L = !0, this.writeChildNode(D, X, I + 1), X.suppressPrettyCount--, L = !1, X.state = Q.CloseTag, this.stream.write("</" + J.name + ">");
                else {
                    this.stream.write(">" + this.endline(J, X, I)), X.state = Q.InsideTag, P = J.children;
                    for (F = 0, z = P.length; F < z; F++) V = P[F], this.writeChildNode(V, X, I + 1);
                    X.state = Q.CloseTag, this.stream.write(this.indent(J, X, I) + "</" + J.name + ">")
                }
                return this.stream.write(this.endline(J, X, I)), X.state = Q.None, this.closeNode(J, X, I)
            }
            processingInstruction(J, X, I) {
                return this.stream.write(super.processingInstruction(J, X, I))
            }
            raw(J, X, I) {
                return this.stream.write(super.raw(J, X, I))
            }
            text(J, X, I) {
                return this.stream.write(super.text(J, X, I))
            }
            dtdAttList(J, X, I) {
                return this.stream.write(super.dtdAttList(J, X, I))
            }
            dtdElement(J, X, I) {
                return this.stream.write(super.dtdElement(J, X, I))
            }
            dtdEntity(J, X, I) {
                return this.stream.write(super.dtdEntity(J, X, I))
            }
            dtdNotation(J, X, I) {
                return this.stream.write(super.dtdNotation(J, X, I))
            }
        }
    }).call(c_2)
});
