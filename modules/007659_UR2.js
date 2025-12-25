var UR2 = U((NS5) => {
    var exA = cxA().NAMESPACE,
        tV0 = /[A-Z_a-z\xC0-\xD6\xD8-\xF6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,
        HR2 = new RegExp("[\\-\\.0-9" + tV0.source.slice(1, -1) + "\\u00B7\\u0300-\\u036F\\u203F-\\u2040]"),
        DR2 = new RegExp("^" + tV0.source + HR2.source + "*(?::" + tV0.source + HR2.source + "*)?$"),
        rxA = 0,
        Vr = 1,
        ZHA = 2,
        sxA = 3,
        YHA = 4,
        JHA = 5,
        txA = 6,
        rY1 = 7;

    function XHA(A, Q) {
        if (this.message = A, this.locator = Q, Error.captureStackTrace) Error.captureStackTrace(this, XHA)
    }
    XHA.prototype = Error();
    XHA.prototype.name = XHA.name;

    function zR2() {}
    zR2.prototype = {
        parse: function(A, Q, B) {
            var G = this.domBuilder;
            G.startDocument(), CR2(Q, Q = {}), ES5(A, Q, B, G, this.errorHandler), G.endDocument()
        }
    };

    function ES5(A, Q, B, G, Z) {
        function Y(e) {
            if (e > 65535) {
                e -= 65536;
                var QA = 55296 + (e >> 10),
                    TA = 56320 + (e & 1023);
                return String.fromCharCode(QA, TA)
            } else return String.fromCharCode(e)
        }

        function J(e) {
            var QA = e.slice(1, -1);
            if (Object.hasOwnProperty.call(B, QA)) return B[QA];
            else if (QA.charAt(0) === "#") return Y(parseInt(QA.substr(1).replace("x", "0x")));
            else return Z.error("entity not found:" + e), e
        }

        function X(e) {
            if (e > E) {
                var QA = A.substring(E, e).replace(/&#?\w+;/g, J);
                H && I(E), G.characters(QA, 0, e - E), E = e
            }
        }

        function I(e, QA) {
            while (e >= K && (QA = V.exec(A))) W = QA.index, K = W + QA[0].length, H.lineNumber++;
            H.columnNumber = e - W + 1
        }
        var W = 0,
            K = 0,
            V = /.*(?:\r\n?|\n)|.*$/g,
            H = G.locator,
            D = [{
                currentNSMap: Q
            }],
            F = {},
            E = 0;
        while (!0) {
            try {
                var z = A.indexOf("<", E);
                if (z < 0) {
                    if (!A.substr(E).match(/^\s*$/)) {
                        var $ = G.doc,
                            L = $.createTextNode(A.substr(E));
                        $.appendChild(L), G.currentElement = L
                    }
                    return
                }
                if (z > E) X(z);
                switch (A.charAt(z + 1)) {
                    case "/":
                        var g = A.indexOf(">", z + 3),
                            N = A.substring(z + 2, g).replace(/[ \t\n\r]+$/g, ""),
                            M = D.pop();
                        if (g < 0) N = A.substring(z + 2).replace(/[\s<].*/, ""), Z.error("end tag name: " + N + " is not complete:" + M.tagName), g = z + 1 + N.length;
                        else if (N.match(/\s</)) N = N.replace(/[\s<].*/, ""), Z.error("end tag name: " + N + " maybe not complete"), g = z + 1 + N.length;
                        var R = M.localNSMap,
                            j = M.tagName == N,
                            P = j || M.tagName && M.tagName.toLowerCase() == N.toLowerCase();
                        if (P) {
                            if (G.endElement(M.uri, M.localName, N), R) {
                                for (var b in R)
                                    if (Object.prototype.hasOwnProperty.call(R, b)) G.endPrefixMapping(b)
                            }
                            if (!j) Z.fatalError("end tag name: " + N + " is not match the current start tagName:" + M.tagName)
                        } else D.push(M);
                        g++;
                        break;
                    case "?":
                        H && I(z), g = wS5(A, z, G);
                        break;
                    case "!":
                        H && I(z), g = US5(A, z, G, Z);
                        break;
                    default:
                        H && I(z);
                        var S = new $R2,
                            u = D[D.length - 1].currentNSMap,
                            g = zS5(A, z, S, u, J, Z),
                            s = S.length;
                        if (!S.closed && $S5(A, g, S.tagName, F)) {
                            if (S.closed = !0, !B.nbsp) Z.warning("unclosed xml attribute")
                        }
                        if (H && s) {
                            var c = FR2(H, {});
                            for (var v = 0; v < s; v++) {
                                var d = S[v];
                                I(d.offset), d.locator = FR2(H, {})
                            }
                            if (G.locator = c, ER2(S, G, u)) D.push(S);
                            G.locator = H
                        } else if (ER2(S, G, u)) D.push(S);
                        if (exA.isHTML(S.uri) && !S.closed) g = CS5(A, g, S.tagName, J, G);
                        else g++
                }
            } catch (e) {
                if (e instanceof XHA) throw e;
                Z.error("element parse error: " + e), g = -1
            }
            if (g > E) E = g;
            else X(Math.max(z, E) + 1)
        }
    }

    function FR2(A, Q) {
        return Q.lineNumber = A.lineNumber, Q.columnNumber = A.columnNumber, Q
    }

    function zS5(A, Q, B, G, Z, Y) {
        function J(D, F, E) {
            if (B.attributeNames.hasOwnProperty(D)) Y.fatalError("Attribute " + D + " redefined");
            B.addValue(D, F.replace(/[\t\n\r]/g, " ").replace(/&#?\w+;/g, Z), E)
        }
        var X, I, W = ++Q,
            K = rxA;
        while (!0) {
            var V = A.charAt(W);
            switch (V) {
                case "=":
                    if (K === Vr) X = A.slice(Q, W), K = sxA;
                    else if (K === ZHA) K = sxA;
                    else throw Error("attribute equal must after attrName");
                    break;
                case "'":
                case '"':
                    if (K === sxA || K === Vr) {
                        if (K === Vr) Y.warning('attribute value must after "="'), X = A.slice(Q, W);
                        if (Q = W + 1, W = A.indexOf(V, Q), W > 0) I = A.slice(Q, W), J(X, I, Q - 1), K = JHA;
                        else throw Error("attribute value no end '" + V + "' match")
                    } else if (K == YHA) I = A.slice(Q, W), J(X, I, Q), Y.warning('attribute "' + X + '" missed start quot(' + V + ")!!"), Q = W + 1, K = JHA;
                    else throw Error('attribute value must after "="');
                    break;
                case "/":
                    switch (K) {
                        case rxA:
                            B.setTagName(A.slice(Q, W));
                        case JHA:
                        case txA:
                        case rY1:
                            K = rY1, B.closed = !0;
                        case YHA:
                        case Vr:
                            break;
                        case ZHA:
                            B.closed = !0;
                            break;
                        default:
                            throw Error("attribute invalid close char('/')")
                    }
                    break;
                case "":
                    if (Y.error("unexpected end of input"), K == rxA) B.setTagName(A.slice(Q, W));
                    return W;
                case ">":
                    switch (K) {
                        case rxA:
                            B.setTagName(A.slice(Q, W));
                        case JHA:
                        case txA:
                        case rY1:
                            break;
                        case YHA:
                        case Vr:
                            if (I = A.slice(Q, W), I.slice(-1) === "/") B.closed = !0, I = I.slice(0, -1);
                        case ZHA:
                            if (K === ZHA) I = X;
                            if (K == YHA) Y.warning('attribute "' + I + '" missed quot(")!'), J(X, I, Q);
                            else {
                                if (!exA.isHTML(G[""]) || !I.match(/^(?:disabled|checked|selected)$/i)) Y.warning('attribute "' + I + '" missed value!! "' + I + '" instead!!');
                                J(I, I, Q)
                            }
                            break;
                        case sxA:
                            throw Error("attribute value missed!!")
                    }
                    return W;
                case "":
                    V = " ";
                default:
                    if (V <= " ") switch (K) {
                        case rxA:
                            B.setTagName(A.slice(Q, W)), K = txA;
                            break;
                        case Vr:
                            X = A.slice(Q, W), K = ZHA;
                            break;
                        case YHA:
                            var I = A.slice(Q, W);
                            Y.warning('attribute "' + I + '" missed quot(")!!'), J(X, I, Q);
                        case JHA:
                            K = txA;
                            break
                    } else switch (K) {
                        case ZHA:
                            var H = B.tagName;
                            if (!exA.isHTML(G[""]) || !X.match(/^(?:disabled|checked|selected)$/i)) Y.warning('attribute "' + X + '" missed value!! "' + X + '" instead2!!');
                            J(X, X, Q), Q = W, K = Vr;
                            break;
                        case JHA:
                            Y.warning('attribute space is required"' + X + '"!!');
                        case txA:
                            K = Vr, Q = W;
                            break;
                        case sxA:
                            K = YHA, Q = W;
                            break;
                        case rY1:
                            throw Error("elements closed character '/' and '>' must be connected to")
                    }
            }
            W++
        }
    }

    function ER2(A, Q, B) {
        var G = A.tagName,
            Z = null,
            V = A.length;
        while (V--) {
            var Y = A[V],
                J = Y.qName,
                X = Y.value,
                H = J.indexOf(":");
            if (H > 0) var I = Y.prefix = J.slice(0, H),
                W = J.slice(H + 1),
                K = I === "xmlns" && W;
            else W = J, I = null, K = J === "xmlns" && "";
            if (Y.localName = W, K !== !1) {
                if (Z == null) Z = {}, CR2(B, B = {});
                B[K] = Z[K] = X, Y.uri = exA.XMLNS, Q.startPrefixMapping(K, X)
            }
        }
        var V = A.length;
        while (V--) {
            Y = A[V];
            var I = Y.prefix;
            if (I) {
                if (I === "xml") Y.uri = exA.XML;
                if (I !== "xmlns") Y.uri = B[I || ""]
            }
        }
        var H = G.indexOf(":");
        if (H > 0) I = A.prefix = G.slice(0, H), W = A.localName = G.slice(H + 1);
        else I = null, W = A.localName = G;
        var D = A.uri = B[I || ""];
        if (Q.startElement(D, W, G, A), A.closed) {
            if (Q.endElement(D, W, G), Z) {
                for (I in Z)
                    if (Object.prototype.hasOwnProperty.call(Z, I)) Q.endPrefixMapping(I)
            }
        } else return A.currentNSMap = B, A.localNSMap = Z, !0
    }

    function CS5(A, Q, B, G, Z) {
        if (/^(?:script|textarea)$/i.test(B)) {
            var Y = A.indexOf("</" + B + ">", Q),
                J = A.substring(Q + 1, Y);
            if (/[&<]/.test(J)) {
                if (/^script$/i.test(B)) return Z.characters(J, 0, J.length), Y;
                return J = J.replace(/&#?\w+;/g, G), Z.characters(J, 0, J.length), Y
            }
        }
        return Q + 1
    }

    function $S5(A, Q, B, G) {
        var Z = G[B];
        if (Z == null) {
            if (Z = A.lastIndexOf("</" + B + ">"), Z < Q) Z = A.lastIndexOf("</" + B);
            G[B] = Z
        }
        return Z < Q
    }

    function CR2(A, Q) {
        for (var B in A)
            if (Object.prototype.hasOwnProperty.call(A, B)) Q[B] = A[B]
    }

    function US5(A, Q, B, G) {
        var Z = A.charAt(Q + 2);
        switch (Z) {
            case "-":
                if (A.charAt(Q + 3) === "-") {
                    var Y = A.indexOf("-->", Q + 4);
                    if (Y > Q) return B.comment(A, Q + 4, Y - Q - 4), Y + 3;
                    else return G.error("Unclosed comment"), -1
                } else return -1;
            default:
                if (A.substr(Q + 3, 6) == "CDATA[") {
                    var Y = A.indexOf("]]>", Q + 9);
                    return B.startCDATA(), B.characters(A, Q + 9, Y - Q - 9), B.endCDATA(), Y + 3
                }
                var J = qS5(A, Q),
                    X = J.length;
                if (X > 1 && /!doctype/i.test(J[0][0])) {
                    var I = J[1][0],
                        W = !1,
                        K = !1;
                    if (X > 3) {
                        if (/^public$/i.test(J[2][0])) W = J[3][0], K = X > 4 && J[4][0];
                        else if (/^system$/i.test(J[2][0])) K = J[3][0]
                    }
                    var V = J[X - 1];
                    return B.startDTD(I, W, K), B.endDTD(), V.index + V[0].length
                }
        }
        return -1
    }

    function wS5(A, Q, B) {
        var G = A.indexOf("?>", Q);
        if (G) {
            var Z = A.substring(Q, G).match(/^<\?(\S*)\s*([\s\S]*?)\s*$/);
            if (Z) {
                var Y = Z[0].length;
                return B.processingInstruction(Z[1], Z[2]), G + 2
            } else return -1
        }
        return -1
    }

    function $R2() {
        this.attributeNames = {}
    }
    $R2.prototype = {
        setTagName: function(A) {
            if (!DR2.test(A)) throw Error("invalid tagName:" + A);
            this.tagName = A
        },
        addValue: function(A, Q, B) {
            if (!DR2.test(A)) throw Error("invalid attribute:" + A);
            this.attributeNames[A] = this.length, this[this.length++] = {
                qName: A,
                value: Q,
                offset: B
            }
        },
        length: 0,
        getLocalName: function(A) {
            return this[A].localName
        },
        getLocator: function(A) {
            return this[A].locator
        },
        getQName: function(A) {
            return this[A].qName
        },
        getURI: function(A) {
            return this[A].uri
        },
        getValue: function(A) {
            return this[A].value
        }
    };

    function qS5(A, Q) {
        var B, G = [],
            Z = /'[^']+'|"[^"]+"|[^\s<>\/=]+=?|(\/?\s*>|<)/g;
        Z.lastIndex = Q, Z.exec(A);
        while (B = Z.exec(A))
            if (G.push(B), B[1]) return G
    }
    NS5.XMLReader = zR2;
    NS5.ParseError = XHA
});
