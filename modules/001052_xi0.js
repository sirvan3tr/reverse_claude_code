var xi0 = U((sT7, Si0) => {
    function Pi0(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Tn9(A) {
        return XzA("(", A, ")*")
    }

    function Pn9(A) {
        return XzA("(", A, ")?")
    }

    function XzA(...A) {
        return A.map((B) => Pi0(B)).join("")
    }

    function Sn9(...A) {
        return "(" + A.map((B) => Pi0(B)).join("|") + ")"
    }

    function xn9(A) {
        let Q = {
                "builtin-name": ["action", "bindattr", "collection", "component", "concat", "debugger", "each", "each-in", "get", "hash", "if", "in", "input", "link-to", "loc", "log", "lookup", "mut", "outlet", "partial", "query-params", "render", "template", "textarea", "unbound", "unless", "view", "with", "yield"]
            },
            B = {
                literal: ["true", "false", "undefined", "null"]
            },
            G = /""|"[^"]+"/,
            Z = /''|'[^']+'/,
            Y = /\[\]|\[[^\]]+\]/,
            J = /[^\s!"#%&'()*+,.\/;<=>@\[\\\]^`{|}~]+/,
            X = /(\.|\/)/,
            I = Sn9(G, Z, Y, J),
            W = XzA(Pn9(/\.|\.\/|\//), I, Tn9(XzA(X, I))),
            K = XzA("(", Y, "|", J, ")(?==)"),
            V = {
                begin: W,
                lexemes: /[\w.\/]+/
            },
            H = A.inherit(V, {
                keywords: B
            }),
            D = {
                begin: /\(/,
                end: /\)/
            },
            F = {
                className: "attr",
                begin: K,
                relevance: 0,
                starts: {
                    begin: /=/,
                    end: /=/,
                    starts: {
                        contains: [A.NUMBER_MODE, A.QUOTE_STRING_MODE, A.APOS_STRING_MODE, H, D]
                    }
                }
            },
            E = {
                begin: /as\s+\|/,
                keywords: {
                    keyword: "as"
                },
                end: /\|/,
                contains: [{
                    begin: /\w+/
                }]
            },
            z = {
                contains: [A.NUMBER_MODE, A.QUOTE_STRING_MODE, A.APOS_STRING_MODE, E, F, H, D],
                returnEnd: !0
            },
            $ = A.inherit(V, {
                className: "name",
                keywords: Q,
                starts: A.inherit(z, {
                    end: /\)/
                })
            });
        D.contains = [$];
        let L = A.inherit(V, {
                keywords: Q,
                className: "name",
                starts: A.inherit(z, {
                    end: /\}\}/
                })
            }),
            N = A.inherit(V, {
                keywords: Q,
                className: "name"
            }),
            M = A.inherit(V, {
                className: "name",
                keywords: Q,
                starts: A.inherit(z, {
                    end: /\}\}/
                })
            });
        return {
            name: "Handlebars",
            aliases: ["hbs", "html.hbs", "html.handlebars", "htmlbars"],
            case_insensitive: !0,
            subLanguage: "xml",
            contains: [{
                begin: /\\\{\{/,
                skip: !0
            }, {
                begin: /\\\\(?=\{\{)/,
                skip: !0
            }, A.COMMENT(/\{\{!--/, /--\}\}/), A.COMMENT(/\{\{!/, /\}\}/), {
                className: "template-tag",
                begin: /\{\{\{\{(?!\/)/,
                end: /\}\}\}\}/,
                contains: [L],
                starts: {
                    end: /\{\{\{\{\//,
                    returnEnd: !0,
                    subLanguage: "xml"
                }
            }, {
                className: "template-tag",
                begin: /\{\{\{\{\//,
                end: /\}\}\}\}/,
                contains: [N]
            }, {
                className: "template-tag",
                begin: /\{\{#/,
                end: /\}\}/,
                contains: [L]
            }, {
                className: "template-tag",
                begin: /\{\{(?=else\}\})/,
                end: /\}\}/,
                keywords: "else"
            }, {
                className: "template-tag",
                begin: /\{\{(?=else if)/,
                end: /\}\}/,
                keywords: "else if"
            }, {
                className: "template-tag",
                begin: /\{\{\//,
                end: /\}\}/,
                contains: [N]
            }, {
                className: "template-variable",
                begin: /\{\{\{/,
                end: /\}\}\}/,
                contains: [M]
            }, {
                className: "template-variable",
                begin: /\{\{/,
                end: /\}\}/,
                contains: [M]
            }]
        }
    }
    Si0.exports = xn9
});
