var QI1 = U((iHA, ab2) => {
    var tX1 = Object.create(null, {
            location: {
                get: function() {
                    throw Error("window.location is not supported.")
                }
            }
        }),
        lp5 = function(A, Q) {
            return A.compareDocumentPosition(Q)
        },
        ip5 = function(A, Q) {
            return lp5(A, Q) & 2 ? 1 : -1
        },
        AI1 = function(A) {
            while ((A = A.nextSibling) && A.nodeType !== 1);
            return A
        },
        lHA = function(A) {
            while ((A = A.previousSibling) && A.nodeType !== 1);
            return A
        },
        np5 = function(A) {
            if (A = A.firstChild)
                while (A.nodeType !== 1 && (A = A.nextSibling));
            return A
        },
        ap5 = function(A) {
            if (A = A.lastChild)
                while (A.nodeType !== 1 && (A = A.previousSibling));
            return A
        },
        cHA = function(A) {
            if (!A.parentNode) return !1;
            var Q = A.parentNode.nodeType;
            return Q === 1 || Q === 9
        },
        pb2 = function(A) {
            if (!A) return A;
            var Q = A[0];
            if (Q === '"' || Q === "'") {
                if (A[A.length - 1] === Q) A = A.slice(1, -1);
                else A = A.slice(1);
                return A.replace(n4.str_escape, function(B) {
                    var G = /^\\(?:([0-9A-Fa-f]+)|([\r\n\f]+))/.exec(B);
                    if (!G) return B.slice(1);
                    if (G[2]) return "";
                    var Z = parseInt(G[1], 16);
                    return String.fromCodePoint ? String.fromCodePoint(Z) : String.fromCharCode(Z)
                })
            } else if (n4.ident.test(A)) return mr(A);
            else return A
        },
        mr = function(A) {
            return A.replace(n4.escape, function(Q) {
                var B = /^\\([0-9A-Fa-f]+)/.exec(Q);
                if (!B) return Q[1];
                var G = parseInt(B[1], 16);
                return String.fromCodePoint ? String.fromCodePoint(G) : String.fromCharCode(G)
            })
        },
        op5 = function() {
            if (Array.prototype.indexOf) return Array.prototype.indexOf;
            return function(A, Q) {
                var B = this.length;
                while (B--)
                    if (this[B] === Q) return B;
                return -1
            }
        }(),
        lb2 = function(A, Q) {
            var B = n4.inside.source.replace(/</g, A).replace(/>/g, Q);
            return new RegExp(B)
        },
        Yq = function(A, Q, B) {
            return A = A.source, A = A.replace(Q, B.source || B), new RegExp(A)
        },
        cb2 = function(A, Q) {
            return A.replace(/^(?:\w+:\/\/|\/+)/, "").replace(/(?:\/+|\/*#.*?)$/, "").split("/", Q).join("/")
        },
        rp5 = function(A, Q) {
            var B = A.replace(/\s+/g, ""),
                G;
            if (B === "even") B = "2n+0";
            else if (B === "odd") B = "2n+1";
            else if (B.indexOf("n") === -1) B = "0n" + B;
            return G = /^([+-])?(\d+)?n([+-])?(\d+)?$/.exec(B), {
                group: G[1] === "-" ? -(G[2] || 1) : +(G[2] || 1),
                offset: G[4] ? G[3] === "-" ? -G[4] : +G[4] : 0
            }
        },
        eE0 = function(A, Q, B) {
            var G = rp5(A),
                Z = G.group,
                Y = G.offset,
                J = !B ? np5 : ap5,
                X = !B ? AI1 : lHA;
            return function(I) {
                if (!cHA(I)) return;
                var W = J(I.parentNode),
                    K = 0;
                while (W) {
                    if (Q(W, I)) K++;
                    if (W === I) return K -= Y, Z && K ? K % Z === 0 && K < 0 === Z < 0 : !K;
                    W = X(W)
                }
            }
        },
        zD = {
            "*": function() {
                return function() {
                    return !0
                }
            }(),
            type: function(A) {
                return A = A.toLowerCase(),
                    function(Q) {
                        return Q.nodeName.toLowerCase() === A
                    }
            },
            attr: function(A, Q, B, G) {
                return Q = ib2[Q],
                    function(Z) {
                        var Y;
                        switch (A) {
                            case "for":
                                Y = Z.htmlFor;
                                break;
                            case "class":
                                if (Y = Z.className, Y === "" && Z.getAttribute("class") == null) Y = null;
                                break;
                            case "href":
                            case "src":
                                Y = Z.getAttribute(A, 2);
                                break;
                            case "title":
                                Y = Z.getAttribute("title") || null;
                                break;
                            case "id":
                            case "lang":
                            case "dir":
                            case "accessKey":
                            case "hidden":
                            case "tabIndex":
                            case "style":
                                if (Z.getAttribute) {
                                    Y = Z.getAttribute(A);
                                    break
                                }
                            default:
                                if (Z.hasAttribute && !Z.hasAttribute(A)) break;
                                Y = Z[A] != null ? Z[A] : Z.getAttribute && Z.getAttribute(A);
                                break
                        }
                        if (Y == null) return;
                        if (Y = Y + "", G) Y = Y.toLowerCase(), B = B.toLowerCase();
                        return Q(Y, B)
                    }
            },
            ":first-child": function(A) {
                return !lHA(A) && cHA(A)
            },
            ":last-child": function(A) {
                return !AI1(A) && cHA(A)
            },
            ":only-child": function(A) {
                return !lHA(A) && !AI1(A) && cHA(A)
            },
            ":nth-child": function(A, Q) {
                return eE0(A, function() {
                    return !0
                }, Q)
            },
            ":nth-last-child": function(A) {
                return zD[":nth-child"](A, !0)
            },
            ":root": function(A) {
                return A.ownerDocument.documentElement === A
            },
            ":empty": function(A) {
                return !A.firstChild
            },
            ":not": function(A) {
                var Q = Qz0(A);
                return function(B) {
                    return !Q(B)
                }
            },
            ":first-of-type": function(A) {
                if (!cHA(A)) return;
                var Q = A.nodeName;
                while (A = lHA(A))
                    if (A.nodeName === Q) return;
                return !0
            },
            ":last-of-type": function(A) {
                if (!cHA(A)) return;
                var Q = A.nodeName;
                while (A = AI1(A))
                    if (A.nodeName === Q) return;
                return !0
            },
            ":only-of-type": function(A) {
                return zD[":first-of-type"](A) && zD[":last-of-type"](A)
            },
            ":nth-of-type": function(A, Q) {
                return eE0(A, function(B, G) {
                    return B.nodeName === G.nodeName
                }, Q)
            },
            ":nth-last-of-type": function(A) {
                return zD[":nth-of-type"](A, !0)
            },
            ":checked": function(A) {
                return !!(A.checked || A.selected)
            },
            ":indeterminate": function(A) {
                return !zD[":checked"](A)
            },
            ":enabled": function(A) {
                return !A.disabled && A.type !== "hidden"
            },
            ":disabled": function(A) {
                return !!A.disabled
            },
            ":target": function(A) {
                return A.id === tX1.location.hash.substring(1)
            },
            ":focus": function(A) {
                return A === A.ownerDocument.activeElement
            },
            ":is": function(A) {
                return Qz0(A)
            },
            ":matches": function(A) {
                return zD[":is"](A)
            },
            ":nth-match": function(A, Q) {
                var B = A.split(/\s*,\s*/),
                    G = B.shift(),
                    Z = Qz0(B.join(","));
                return eE0(G, Z, Q)
            },
            ":nth-last-match": function(A) {
                return zD[":nth-match"](A, !0)
            },
            ":links-here": function(A) {
                return A + "" === tX1.location + ""
            },
            ":lang": function(A) {
                return function(Q) {
                    while (Q) {
                        if (Q.lang) return Q.lang.indexOf(A) === 0;
                        Q = Q.parentNode
                    }
                }
            },
            ":dir": function(A) {
                return function(Q) {
                    while (Q) {
                        if (Q.dir) return Q.dir === A;
                        Q = Q.parentNode
                    }
                }
            },
            ":scope": function(A, Q) {
                var B = Q || A.ownerDocument;
                if (B.nodeType === 9) return A === B.documentElement;
                return A === B
            },
            ":any-link": function(A) {
                return typeof A.href === "string"
            },
            ":local-link": function(A) {
                if (A.nodeName) return A.href && A.host === tX1.location.host;
                var Q = +A + 1;
                return function(B) {
                    if (!B.href) return;
                    var G = tX1.location + "",
                        Z = B + "";
                    return cb2(G, Q) === cb2(Z, Q)
                }
            },
            ":default": function(A) {
                return !!A.defaultSelected
            },
            ":valid": function(A) {
                return A.willValidate || A.validity && A.validity.valid
            },
            ":invalid": function(A) {
                return !zD[":valid"](A)
            },
            ":in-range": function(A) {
                return A.value > A.min && A.value <= A.max
            },
            ":out-of-range": function(A) {
                return !zD[":in-range"](A)
            },
            ":required": function(A) {
                return !!A.required
            },
            ":optional": function(A) {
                return !A.required
            },
            ":read-only": function(A) {
                if (A.readOnly) return !0;
                var Q = A.getAttribute("contenteditable"),
                    B = A.contentEditable,
                    G = A.nodeName.toLowerCase();
                return G = G !== "input" && G !== "textarea", (G || A.disabled) && Q == null && B !== "true"
            },
            ":read-write": function(A) {
                return !zD[":read-only"](A)
            },
            ":hover": function() {
                throw Error(":hover is not supported.")
            },
            ":active": function() {
                throw Error(":active is not supported.")
            },
            ":link": function() {
                throw Error(":link is not supported.")
            },
            ":visited": function() {
                throw Error(":visited is not supported.")
            },
            ":column": function() {
                throw Error(":column is not supported.")
            },
            ":nth-column": function() {
                throw Error(":nth-column is not supported.")
            },
            ":nth-last-column": function() {
                throw Error(":nth-last-column is not supported.")
            },
            ":current": function() {
                throw Error(":current is not supported.")
            },
            ":past": function() {
                throw Error(":past is not supported.")
            },
            ":future": function() {
                throw Error(":future is not supported.")
            },
            ":contains": function(A) {
                return function(Q) {
                    var B = Q.innerText || Q.textContent || Q.value || "";
                    return B.indexOf(A) !== -1
                }
            },
            ":has": function(A) {
                return function(Q) {
                    return nb2(A, Q).length > 0
                }
            }
        },
        ib2 = {
            "-": function() {
                return !0
            },
            "=": function(A, Q) {
                return A === Q
            },
            "*=": function(A, Q) {
                return A.indexOf(Q) !== -1
            },
            "~=": function(A, Q) {
                var B, G, Z, Y;
                for (G = 0;; G = B + 1) {
                    if (B = A.indexOf(Q, G), B === -1) return !1;
                    if (Z = A[B - 1], Y = A[B + Q.length], (!Z || Z === " ") && (!Y || Y === " ")) return !0
                }
            },
            "|=": function(A, Q) {
                var B = A.indexOf(Q),
                    G;
                if (B !== 0) return;
                return G = A[B + Q.length], G === "-" || !G
            },
            "^=": function(A, Q) {
                return A.indexOf(Q) === 0
            },
            "$=": function(A, Q) {
                var B = A.lastIndexOf(Q);
                return B !== -1 && B + Q.length === A.length
            },
            "!=": function(A, Q) {
                return A !== Q
            }
        },
        WvA = {
            " ": function(A) {
                return function(Q) {
                    while (Q = Q.parentNode)
                        if (A(Q)) return Q
                }
            },
            ">": function(A) {
                return function(Q) {
                    if (Q = Q.parentNode) return A(Q) && Q
                }
            },
            "+": function(A) {
                return function(Q) {
                    if (Q = lHA(Q)) return A(Q) && Q
                }
            },
            "~": function(A) {
                return function(Q) {
                    while (Q = lHA(Q))
                        if (A(Q)) return Q
                }
            },
            noop: function(A) {
                return function(Q) {
                    return A(Q) && Q
                }
            },
            ref: function(A, Q) {
                var B;

                function G(Z) {
                    var Y = Z.ownerDocument,
                        J = Y.getElementsByTagName("*"),
                        X = J.length;
                    while (X--)
                        if (B = J[X], G.test(Z)) return B = null, !0;
                    B = null
                }
                return G.combinator = function(Z) {
                    if (!B || !B.getAttribute) return;
                    var Y = B.getAttribute(Q) || "";
                    if (Y[0] === "#") Y = Y.substring(1);
                    if (Y === Z.id && A(B)) return B
                }, G
            }
        },
        n4 = {
            escape: /\\(?:[^0-9A-Fa-f\r\n]|[0-9A-Fa-f]{1,6}[\r\n\t ]?)/g,
            str_escape: /(escape)|\\(\n|\r\n?|\f)/g,
            nonascii: /[\u00A0-\uFFFF]/,
            cssid: /(?:(?!-?[0-9])(?:escape|nonascii|[-_a-zA-Z0-9])+)/,
            qname: /^ *(cssid|\*)/,
            simple: /^(?:([.#]cssid)|pseudo|attr)/,
            ref: /^ *\/(cssid)\/ */,
            combinator: /^(?: +([^ \w*.#\\]) +|( )+|([^ \w*.#\\]))(?! *$)/,
            attr: /^\[(cssid)(?:([^\w]?=)(inside))?\]/,
            pseudo: /^(:cssid)(?:\((inside)\))?/,
            inside: /(?:"(?:\\"|[^"])*"|'(?:\\'|[^'])*'|<[^"'>]*>|\\["'>]|[^"'>])*/,
            ident: /^(cssid)$/
        };
    n4.cssid = Yq(n4.cssid, "nonascii", n4.nonascii);
    n4.cssid = Yq(n4.cssid, "escape", n4.escape);
    n4.qname = Yq(n4.qname, "cssid", n4.cssid);
    n4.simple = Yq(n4.simple, "cssid", n4.cssid);
    n4.ref = Yq(n4.ref, "cssid", n4.cssid);
    n4.attr = Yq(n4.attr, "cssid", n4.cssid);
    n4.pseudo = Yq(n4.pseudo, "cssid", n4.cssid);
    n4.inside = Yq(n4.inside, `[^"'>]*`, n4.inside);
    n4.attr = Yq(n4.attr, "inside", lb2("\\[", "\\]"));
    n4.pseudo = Yq(n4.pseudo, "inside", lb2("\\(", "\\)"));
    n4.simple = Yq(n4.simple, "pseudo", n4.pseudo);
    n4.simple = Yq(n4.simple, "attr", n4.attr);
    n4.ident = Yq(n4.ident, "cssid", n4.cssid);
    n4.str_escape = Yq(n4.str_escape, "escape", n4.escape);
    var KvA = function(A) {
            var Q = A.replace(/^\s+|\s+$/g, ""),
                B, G = [],
                Z = [],
                Y, J, X, I, W;
            while (Q) {
                if (X = n4.qname.exec(Q)) Q = Q.substring(X[0].length), J = mr(X[1]), Z.push(eX1(J, !0));
                else if (X = n4.simple.exec(Q)) Q = Q.substring(X[0].length), J = "*", Z.push(eX1(J, !0)), Z.push(eX1(X));
                else throw SyntaxError("Invalid selector.");
                while (X = n4.simple.exec(Q)) Q = Q.substring(X[0].length), Z.push(eX1(X));
                if (Q[0] === "!") Q = Q.substring(1), Y = tp5(), Y.qname = J, Z.push(Y.simple);
                if (X = n4.ref.exec(Q)) {
                    Q = Q.substring(X[0].length), W = WvA.ref(Az0(Z), mr(X[1])), G.push(W.combinator), Z = [];
                    continue
                }
                if (X = n4.combinator.exec(Q)) {
                    if (Q = Q.substring(X[0].length), I = X[1] || X[2] || X[3], I === ",") {
                        G.push(WvA.noop(Az0(Z)));
                        break
                    }
                } else I = "noop";
                if (!WvA[I]) throw SyntaxError("Bad combinator.");
                G.push(WvA[I](Az0(Z))), Z = []
            }
            if (B = sp5(G), B.qname = J, B.sel = Q, Y) Y.lname = B.qname, Y.test = B, Y.qname = Y.qname, Y.sel = B.sel, B = Y;
            if (W) W.test = B, W.qname = B.qname, W.sel = B.sel, B = W;
            return B
        },
        eX1 = function(A, Q) {
            if (Q) return A === "*" ? zD["*"] : zD.type(A);
            if (A[1]) return A[1][0] === "." ? zD.attr("class", "~=", mr(A[1].substring(1)), !1) : zD.attr("id", "=", mr(A[1].substring(1)), !1);
            if (A[2]) return A[3] ? zD[mr(A[2])](pb2(A[3])) : zD[mr(A[2])];
            if (A[4]) {
                var B = A[6],
                    G = /["'\s]\s*I$/i.test(B);
                if (G) B = B.replace(/\s*I$/i, "");
                return zD.attr(mr(A[4]), A[5] || "-", pb2(B), G)
            }
            throw SyntaxError("Unknown Selector.")
        },
        Az0 = function(A) {
            var Q = A.length,
                B;
            if (Q < 2) return A[0];
            return function(G) {
                if (!G) return;
                for (B = 0; B < Q; B++)
                    if (!A[B](G)) return;
                return !0
            }
        },
        sp5 = function(A) {
            if (A.length < 2) return function(Q) {
                return !!A[0](Q)
            };
            return function(Q) {
                var B = A.length;
                while (B--)
                    if (!(Q = A[B](Q))) return;
                return !0
            }
        },
        tp5 = function() {
            var A;

            function Q(B) {
                var G = B.ownerDocument,
                    Z = G.getElementsByTagName(Q.lname),
                    Y = Z.length;
                while (Y--)
                    if (Q.test(Z[Y]) && A === B) return A = null, !0;
                A = null
            }
            return Q.simple = function(B) {
                return A = B, !0
            }, Q
        },
        Qz0 = function(A) {
            var Q = KvA(A),
                B = [Q];
            while (Q.sel) Q = KvA(Q.sel), B.push(Q);
            if (B.length < 2) return Q;
            return function(G) {
                var Z = B.length,
                    Y = 0;
                for (; Y < Z; Y++)
                    if (B[Y](G)) return !0
            }
        },
        nb2 = function(A, Q) {
            var B = [],
                G = KvA(A),
                Z = Q.getElementsByTagName(G.qname),
                Y = 0,
                J;
            while (J = Z[Y++])
                if (G(J)) B.push(J);
            if (G.sel) {
                while (G.sel) {
                    G = KvA(G.sel), Z = Q.getElementsByTagName(G.qname), Y = 0;
                    while (J = Z[Y++])
                        if (G(J) && op5.call(B, J) === -1) B.push(J)
                }
                B.sort(ip5)
            }
            return B
        };
    ab2.exports = iHA = function(A, Q) {
        var B, G;
        if (Q.nodeType !== 11 && A.indexOf(" ") === -1) {
            if (A[0] === "#" && Q.rooted && /^#[A-Z_][-A-Z0-9_]*$/i.test(A)) {
                if (Q.doc._hasMultipleElementsWithId) {
                    if (B = A.substring(1), !Q.doc._hasMultipleElementsWithId(B)) return G = Q.doc.getElementById(B), G ? [G] : []
                }
            }
            if (A[0] === "." && /^\.\w+$/.test(A)) return Q.getElementsByClassName(A.substring(1));
            if (/^\w+$/.test(A)) return Q.getElementsByTagName(A)
        }
        return nb2(A, Q)
    };
    iHA.selectors = zD;
    iHA.operators = ib2;
    iHA.combinators = WvA;
    iHA.matches = function(A, Q) {
        var B = {
            sel: Q
        };
        do
            if (B = KvA(B.sel), B(A)) return !0; while (B.sel);
        return !1
    }
});
