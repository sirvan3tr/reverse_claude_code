var wg2 = U((LlZ, Ug2) => {
    function dl5(A) {
        for (var Q = 1; Q < arguments.length; Q++) {
            var B = arguments[Q];
            for (var G in B)
                if (B.hasOwnProperty(G)) A[G] = B[G]
        }
        return A
    }

    function rz0(A, Q) {
        return Array(Q + 1).join(A)
    }

    function pl5(A) {
        return A.replace(/^\n*/, "")
    }

    function cl5(A) {
        var Q = A.length;
        while (Q > 0 && A[Q - 1] === `
`) Q--;
        return A.substring(0, Q)
    }
    var ll5 = ["ADDRESS", "ARTICLE", "ASIDE", "AUDIO", "BLOCKQUOTE", "BODY", "CANVAS", "CENTER", "DD", "DIR", "DIV", "DL", "DT", "FIELDSET", "FIGCAPTION", "FIGURE", "FOOTER", "FORM", "FRAMESET", "H1", "H2", "H3", "H4", "H5", "H6", "HEADER", "HGROUP", "HR", "HTML", "ISINDEX", "LI", "MAIN", "MENU", "NAV", "NOFRAMES", "NOSCRIPT", "OL", "OUTPUT", "P", "PRE", "SECTION", "TABLE", "TBODY", "TD", "TFOOT", "TH", "THEAD", "TR", "UL"];

    function sz0(A) {
        return tz0(A, ll5)
    }
    var Vg2 = ["AREA", "BASE", "BR", "COL", "COMMAND", "EMBED", "HR", "IMG", "INPUT", "KEYGEN", "LINK", "META", "PARAM", "SOURCE", "TRACK", "WBR"];

    function Hg2(A) {
        return tz0(A, Vg2)
    }

    function il5(A) {
        return Fg2(A, Vg2)
    }
    var Dg2 = ["A", "TABLE", "THEAD", "TBODY", "TFOOT", "TH", "TD", "IFRAME", "SCRIPT", "AUDIO", "VIDEO"];

    function nl5(A) {
        return tz0(A, Dg2)
    }

    function al5(A) {
        return Fg2(A, Dg2)
    }

    function tz0(A, Q) {
        return Q.indexOf(A.nodeName) >= 0
    }

    function Fg2(A, Q) {
        return A.getElementsByTagName && Q.some(function(B) {
            return A.getElementsByTagName(B).length
        })
    }
    var Sz = {};
    Sz.paragraph = {
        filter: "p",
        replacement: function(A) {
            return `

` + A + `

`
        }
    };
    Sz.lineBreak = {
        filter: "br",
        replacement: function(A, Q, B) {
            return B.br + `
`
        }
    };
    Sz.heading = {
        filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
        replacement: function(A, Q, B) {
            var G = Number(Q.nodeName.charAt(1));
            if (B.headingStyle === "setext" && G < 3) {
                var Z = rz0(G === 1 ? "=" : "-", A.length);
                return `

` + A + `
` + Z + `

`
            } else return `

` + rz0("#", G) + " " + A + `

`
        }
    };
    Sz.blockquote = {
        filter: "blockquote",
        replacement: function(A) {
            return A = A.replace(/^\n+|\n+$/g, ""), A = A.replace(/^/gm, "> "), `

` + A + `

`
        }
    };
    Sz.list = {
        filter: ["ul", "ol"],
        replacement: function(A, Q) {
            var B = Q.parentNode;
            if (B.nodeName === "LI" && B.lastElementChild === Q) return `
` + A;
            else return `

` + A + `

`
        }
    };
    Sz.listItem = {
        filter: "li",
        replacement: function(A, Q, B) {
            A = A.replace(/^\n+/, "").replace(/\n+$/, `
`).replace(/\n/gm, `
    `);
            var G = B.bulletListMarker + "   ",
                Z = Q.parentNode;
            if (Z.nodeName === "OL") {
                var Y = Z.getAttribute("start"),
                    J = Array.prototype.indexOf.call(Z.children, Q);
                G = (Y ? Number(Y) + J : J + 1) + ".  "
            }
            return G + A + (Q.nextSibling && !/\n$/.test(A) ? `
` : "")
        }
    };
    Sz.indentedCodeBlock = {
        filter: function(A, Q) {
            return Q.codeBlockStyle === "indented" && A.nodeName === "PRE" && A.firstChild && A.firstChild.nodeName === "CODE"
        },
        replacement: function(A, Q, B) {
            return `

    ` + Q.firstChild.textContent.replace(/\n/g, `
    `) + `

`
        }
    };
    Sz.fencedCodeBlock = {
        filter: function(A, Q) {
            return Q.codeBlockStyle === "fenced" && A.nodeName === "PRE" && A.firstChild && A.firstChild.nodeName === "CODE"
        },
        replacement: function(A, Q, B) {
            var G = Q.firstChild.getAttribute("class") || "",
                Z = (G.match(/language-(\S+)/) || [null, ""])[1],
                Y = Q.firstChild.textContent,
                J = B.fence.charAt(0),
                X = 3,
                I = new RegExp("^" + J + "{3,}", "gm"),
                W;
            while (W = I.exec(Y))
                if (W[0].length >= X) X = W[0].length + 1;
            var K = rz0(J, X);
            return `

` + K + Z + `
` + Y.replace(/\n$/, "") + `
` + K + `

`
        }
    };
    Sz.horizontalRule = {
        filter: "hr",
        replacement: function(A, Q, B) {
            return `

` + B.hr + `

`
        }
    };
    Sz.inlineLink = {
        filter: function(A, Q) {
            return Q.linkStyle === "inlined" && A.nodeName === "A" && A.getAttribute("href")
        },
        replacement: function(A, Q) {
            var B = Q.getAttribute("href");
            if (B) B = B.replace(/([()])/g, "\\$1");
            var G = OI1(Q.getAttribute("title"));
            if (G) G = ' "' + G.replace(/"/g, "\\\"") + '"';
            return "[" + A + "](" + B + G + ")"
        }
    };
    Sz.referenceLink = {
        filter: function(A, Q) {
            return Q.linkStyle === "referenced" && A.nodeName === "A" && A.getAttribute("href")
        },
        replacement: function(A, Q, B) {
            var G = Q.getAttribute("href"),
                Z = OI1(Q.getAttribute("title"));
            if (Z) Z = ' "' + Z + '"';
            var Y, J;
            switch (B.linkReferenceStyle) {
                case "collapsed":
                    Y = "[" + A + "][]", J = "[" + A + "]: " + G + Z;
                    break;
                case "shortcut":
                    Y = "[" + A + "]", J = "[" + A + "]: " + G + Z;
                    break;
                default:
                    var X = this.references.length + 1;
                    Y = "[" + A + "][" + X + "]", J = "[" + X + "]: " + G + Z
            }
            return this.references.push(J), Y
        },
        references: [],
        append: function(A) {
            var Q = "";
            if (this.references.length) Q = `

` + this.references.join(`
`) + `

`, this.references = [];
            return Q
        }
    };
    Sz.emphasis = {
        filter: ["em", "i"],
        replacement: function(A, Q, B) {
            if (!A.trim()) return "";
            return B.emDelimiter + A + B.emDelimiter
        }
    };
    Sz.strong = {
        filter: ["strong", "b"],
        replacement: function(A, Q, B) {
            if (!A.trim()) return "";
            return B.strongDelimiter + A + B.strongDelimiter
        }
    };
    Sz.code = {
        filter: function(A) {
            var Q = A.previousSibling || A.nextSibling,
                B = A.parentNode.nodeName === "PRE" && !Q;
            return A.nodeName === "CODE" && !B
        },
        replacement: function(A) {
            if (!A) return "";
            A = A.replace(/\r?\n|\r/g, " ");
            var Q = /^`|^ .*?[^ ].* $|`$/.test(A) ? " " : "",
                B = "`",
                G = A.match(/`+/gm) || [];
            while (G.indexOf(B) !== -1) B = B + "`";
            return B + Q + A + Q + B
        }
    };
    Sz.image = {
        filter: "img",
        replacement: function(A, Q) {
            var B = OI1(Q.getAttribute("alt")),
                G = Q.getAttribute("src") || "",
                Z = OI1(Q.getAttribute("title")),
                Y = Z ? ' "' + Z + '"' : "";
            return G ? "![" + B + "](" + G + Y + ")" : ""
        }
    };

    function OI1(A) {
        return A ? A.replace(/(\n+\s*)+/g, `
`) : ""
    }

    function Eg2(A) {
        this.options = A, this._keep = [], this._remove = [], this.blankRule = {
            replacement: A.blankReplacement
        }, this.keepReplacement = A.keepReplacement, this.defaultRule = {
            replacement: A.defaultReplacement
        }, this.array = [];
        for (var Q in A.rules) this.array.push(A.rules[Q])
    }
    Eg2.prototype = {
        add: function(A, Q) {
            this.array.unshift(Q)
        },
        keep: function(A) {
            this._keep.unshift({
                filter: A,
                replacement: this.keepReplacement
            })
        },
        remove: function(A) {
            this._remove.unshift({
                filter: A,
                replacement: function() {
                    return ""
                }
            })
        },
        forNode: function(A) {
            if (A.isBlank) return this.blankRule;
            var Q;
            if (Q = nz0(this.array, A, this.options)) return Q;
            if (Q = nz0(this._keep, A, this.options)) return Q;
            if (Q = nz0(this._remove, A, this.options)) return Q;
            return this.defaultRule
        },
        forEach: function(A) {
            for (var Q = 0; Q < this.array.length; Q++) A(this.array[Q], Q)
        }
    };

    function nz0(A, Q, B) {
        for (var G = 0; G < A.length; G++) {
            var Z = A[G];
            if (ol5(Z, Q, B)) return Z
        }
        return
    }

    function ol5(A, Q, B) {
        var G = A.filter;
        if (typeof G === "string") {
            if (G === Q.nodeName.toLowerCase()) return !0
        } else if (Array.isArray(G)) {
            if (G.indexOf(Q.nodeName.toLowerCase()) > -1) return !0
        } else if (typeof G === "function") {
            if (G.call(A, Q, B)) return !0
        } else throw TypeError("`filter` needs to be a string, array, or function")
    }

    function rl5(A) {
        var {
            element: Q,
            isBlock: B,
            isVoid: G
        } = A, Z = A.isPre || function(V) {
            return V.nodeName === "PRE"
        };
        if (!Q.firstChild || Z(Q)) return;
        var Y = null,
            J = !1,
            X = null,
            I = Wg2(X, Q, Z);
        while (I !== Q) {
            if (I.nodeType === 3 || I.nodeType === 4) {
                var W = I.data.replace(/[ \r\n\t]+/g, " ");
                if ((!Y || / $/.test(Y.data)) && !J && W[0] === " ") W = W.substr(1);
                if (!W) {
                    I = az0(I);
                    continue
                }
                I.data = W, Y = I
            } else if (I.nodeType === 1) {
                if (B(I) || I.nodeName === "BR") {
                    if (Y) Y.data = Y.data.replace(/ $/, "");
                    Y = null, J = !1
                } else if (G(I) || Z(I)) Y = null, J = !0;
                else if (Y) J = !1
            } else {
                I = az0(I);
                continue
            }
            var K = Wg2(X, I, Z);
            X = I, I = K
        }
        if (Y) {
            if (Y.data = Y.data.replace(/ $/, ""), !Y.data) az0(Y)
        }
    }

    function az0(A) {
        var Q = A.nextSibling || A.parentNode;
        return A.parentNode.removeChild(A), Q
    }

    function Wg2(A, Q, B) {
        if (A && A.parentNode === Q || B(Q)) return Q.nextSibling || Q.parentNode;
        return Q.firstChild || Q.nextSibling || Q.parentNode
    }
    var zg2 = typeof window < "u" ? window : {};

    function sl5() {
        var A = zg2.DOMParser,
            Q = !1;
        try {
            if (new A().parseFromString("", "text/html")) Q = !0
        } catch (B) {}
        return Q
    }

    function tl5() {
        var A = function() {};
        {
            var Q = Ig2();
            A.prototype.parseFromString = function(B) {
                return Q.createDocument(B)
            }
        }
        return A
    }
    var el5 = sl5() ? zg2.DOMParser : tl5();

    function Ai5(A, Q) {
        var B;
        if (typeof A === "string") {
            var G = Qi5().parseFromString('<x-turndown id="turndown-root">' + A + "</x-turndown>", "text/html");
            B = G.getElementById("turndown-root")
        } else B = A.cloneNode(!0);
        return rl5({
            element: B,
            isBlock: sz0,
            isVoid: Hg2,
            isPre: Q.preformattedCode ? Bi5 : null
        }), B
    }
    var oz0;

    function Qi5() {
        return oz0 = oz0 || new el5, oz0
    }

    function Bi5(A) {
        return A.nodeName === "PRE" || A.nodeName === "CODE"
    }

    function Gi5(A, Q) {
        return A.isBlock = sz0(A), A.isCode = A.nodeName === "CODE" || A.parentNode.isCode, A.isBlank = Zi5(A), A.flankingWhitespace = Yi5(A, Q), A
    }

    function Zi5(A) {
        return !Hg2(A) && !nl5(A) && /^\s*$/i.test(A.textContent) && !il5(A) && !al5(A)
    }

    function Yi5(A, Q) {
        if (A.isBlock || Q.preformattedCode && A.isCode) return {
            leading: "",
            trailing: ""
        };
        var B = Ji5(A.textContent);
        if (B.leadingAscii && Kg2("left", A, Q)) B.leading = B.leadingNonAscii;
        if (B.trailingAscii && Kg2("right", A, Q)) B.trailing = B.trailingNonAscii;
        return {
            leading: B.leading,
            trailing: B.trailing
        }
    }

    function Ji5(A) {
        var Q = A.match(/^(([ \t\r\n]*)(\s*))(?:(?=\S)[\s\S]*\S)?((\s*?)([ \t\r\n]*))$/);
        return {
            leading: Q[1],
            leadingAscii: Q[2],
            leadingNonAscii: Q[3],
            trailing: Q[4],
            trailingNonAscii: Q[5],
            trailingAscii: Q[6]
        }
    }

    function Kg2(A, Q, B) {
        var G, Z, Y;
        if (A === "left") G = Q.previousSibling, Z = / $/;
        else G = Q.nextSibling, Z = /^ /;
        if (G) {
            if (G.nodeType === 3) Y = Z.test(G.nodeValue);
            else if (B.preformattedCode && G.nodeName === "CODE") Y = !1;
            else if (G.nodeType === 1 && !sz0(G)) Y = Z.test(G.textContent)
        }
        return Y
    }
    var Xi5 = Array.prototype.reduce,
        Ii5 = [
            [/\\/g, "\\\\"],
            [/\*/g, "\\*"],
            [/^-/g, "\\-"],
            [/^\+ /g, "\\+ "],
            [/^(=+)/g, "\\$1"],
            [/^(#{1,6}) /g, "\\$1 "],
            [/`/g, "\\`"],
            [/^~~~/g, "\\~~~"],
            [/\[/g, "\\["],
            [/\]/g, "\\]"],
            [/^>/g, "\\>"],
            [/_/g, "\\_"],
            [/^(\d+)\. /g, "$1\\. "]
        ];

    function MI1(A) {
        if (!(this instanceof MI1)) return new MI1(A);
        var Q = {
            rules: Sz,
            headingStyle: "setext",
            hr: "* * *",
            bulletListMarker: "*",
            codeBlockStyle: "indented",
            fence: "```",
            emDelimiter: "_",
            strongDelimiter: "**",
            linkStyle: "inlined",
            linkReferenceStyle: "full",
            br: "  ",
            preformattedCode: !1,
            blankReplacement: function(B, G) {
                return G.isBlock ? `

` : ""
            },
            keepReplacement: function(B, G) {
                return G.isBlock ? `

` + G.outerHTML + `

` : G.outerHTML
            },
            defaultReplacement: function(B, G) {
                return G.isBlock ? `

` + B + `

` : B
            }
        };
        this.options = dl5({}, Q, A), this.rules = new Eg2(this.options)
    }
    MI1.prototype = {
        turndown: function(A) {
            if (!Vi5(A)) throw TypeError(A + " is not a string, or an element/document/fragment node.");
            if (A === "") return "";
            var Q = Cg2.call(this, new Ai5(A, this.options));
            return Wi5.call(this, Q)
        },
        use: function(A) {
            if (Array.isArray(A))
                for (var Q = 0; Q < A.length; Q++) this.use(A[Q]);
            else if (typeof A === "function") A(this);
            else throw TypeError("plugin must be a Function or an Array of Functions");
            return this
        },
        addRule: function(A, Q) {
            return this.rules.add(A, Q), this
        },
        keep: function(A) {
            return this.rules.keep(A), this
        },
        remove: function(A) {
            return this.rules.remove(A), this
        },
        escape: function(A) {
            return Ii5.reduce(function(Q, B) {
                return Q.replace(B[0], B[1])
            }, A)
        }
    };

    function Cg2(A) {
        var Q = this;
        return Xi5.call(A.childNodes, function(B, G) {
            G = new Gi5(G, Q.options);
            var Z = "";
            if (G.nodeType === 3) Z = G.isCode ? G.nodeValue : Q.escape(G.nodeValue);
            else if (G.nodeType === 1) Z = Ki5.call(Q, G);
            return $g2(B, Z)
        }, "")
    }

    function Wi5(A) {
        var Q = this;
        return this.rules.forEach(function(B) {
            if (typeof B.append === "function") A = $g2(A, B.append(Q.options))
        }), A.replace(/^[\t\r\n]+/, "").replace(/[\t\r\n\s]+$/, "")
    }

    function Ki5(A) {
        var Q = this.rules.forNode(A),
            B = Cg2.call(this, A),
            G = A.flankingWhitespace;
        if (G.leading || G.trailing) B = B.trim();
        return G.leading + Q.replacement(B, A, this.options) + G.trailing
    }

    function $g2(A, Q) {
        var B = cl5(A),
            G = pl5(Q),
            Z = Math.max(A.length - B.length, Q.length - G.length),
            Y = `

`.substring(0, Z);
        return B + Y + G
    }

    function Vi5(A) {
        return A != null && (typeof A === "string" || A.nodeType && (A.nodeType === 1 || A.nodeType === 9 || A.nodeType === 11))
    }
    Ug2.exports = MI1
});
