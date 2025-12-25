var zn0 = U((FP7, En0) => {
    var P3A = "[0-9](_*[0-9])*",
        quA = `\\.(${P3A})`,
        NuA = "[0-9a-fA-F](_*[0-9a-fA-F])*",
        Da9 = {
            className: "number",
            variants: [{
                begin: `(\\b(${P3A})((${quA})|\\.)?|(${quA}))[eE][+-]?(${P3A})[fFdD]?\\b`
            }, {
                begin: `\\b(${P3A})((${quA})[fFdD]?\\b|\\.([fFdD]\\b)?)`
            }, {
                begin: `(${quA})[fFdD]?\\b`
            }, {
                begin: `\\b(${P3A})[fFdD]\\b`
            }, {
                begin: `\\b0[xX]((${NuA})\\.?|(${NuA})?\\.(${NuA}))[pP][+-]?(${P3A})[fFdD]?\\b`
            }, {
                begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b"
            }, {
                begin: `\\b0[xX](${NuA})[lL]?\\b`
            }, {
                begin: "\\b0(_*[0-7])*[lL]?\\b"
            }, {
                begin: "\\b0[bB][01](_*[01])*[lL]?\\b"
            }],
            relevance: 0
        };

    function Fa9(A) {
        let Q = {
                keyword: "abstract as val var vararg get set class object open private protected public noinline crossinline dynamic final enum if else do while for when throw try catch finally import package is in fun override companion reified inline lateinit init interface annotation data sealed internal infix operator out by constructor super tailrec where const inner suspend typealias external expect actual",
                built_in: "Byte Short Char Int Long Boolean Float Double Void Unit Nothing",
                literal: "true false null"
            },
            B = {
                className: "keyword",
                begin: /\b(break|continue|return|this)\b/,
                starts: {
                    contains: [{
                        className: "symbol",
                        begin: /@\w+/
                    }]
                }
            },
            G = {
                className: "symbol",
                begin: A.UNDERSCORE_IDENT_RE + "@"
            },
            Z = {
                className: "subst",
                begin: /\$\{/,
                end: /\}/,
                contains: [A.C_NUMBER_MODE]
            },
            Y = {
                className: "variable",
                begin: "\\$" + A.UNDERSCORE_IDENT_RE
            },
            J = {
                className: "string",
                variants: [{
                    begin: '"""',
                    end: '"""(?=[^"])',
                    contains: [Y, Z]
                }, {
                    begin: "'",
                    end: "'",
                    illegal: /\n/,
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: '"',
                    end: '"',
                    illegal: /\n/,
                    contains: [A.BACKSLASH_ESCAPE, Y, Z]
                }]
            };
        Z.contains.push(J);
        let X = {
                className: "meta",
                begin: "@(?:file|property|field|get|set|receiver|param|setparam|delegate)\\s*:(?:\\s*" + A.UNDERSCORE_IDENT_RE + ")?"
            },
            I = {
                className: "meta",
                begin: "@" + A.UNDERSCORE_IDENT_RE,
                contains: [{
                    begin: /\(/,
                    end: /\)/,
                    contains: [A.inherit(J, {
                        className: "meta-string"
                    })]
                }]
            },
            W = Da9,
            K = A.COMMENT("/\\*", "\\*/", {
                contains: [A.C_BLOCK_COMMENT_MODE]
            }),
            V = {
                variants: [{
                    className: "type",
                    begin: A.UNDERSCORE_IDENT_RE
                }, {
                    begin: /\(/,
                    end: /\)/,
                    contains: []
                }]
            },
            H = V;
        return H.variants[1].contains = [V], V.variants[1].contains = [H], {
            name: "Kotlin",
            aliases: ["kt", "kts"],
            keywords: Q,
            contains: [A.COMMENT("/\\*\\*", "\\*/", {
                relevance: 0,
                contains: [{
                    className: "doctag",
                    begin: "@[A-Za-z]+"
                }]
            }), A.C_LINE_COMMENT_MODE, K, B, G, X, I, {
                className: "function",
                beginKeywords: "fun",
                end: "[(]|$",
                returnBegin: !0,
                excludeEnd: !0,
                keywords: Q,
                relevance: 5,
                contains: [{
                    begin: A.UNDERSCORE_IDENT_RE + "\\s*\\(",
                    returnBegin: !0,
                    relevance: 0,
                    contains: [A.UNDERSCORE_TITLE_MODE]
                }, {
                    className: "type",
                    begin: /</,
                    end: />/,
                    keywords: "reified",
                    relevance: 0
                }, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    endsParent: !0,
                    keywords: Q,
                    relevance: 0,
                    contains: [{
                        begin: /:/,
                        end: /[=,\/]/,
                        endsWithParent: !0,
                        contains: [V, A.C_LINE_COMMENT_MODE, K],
                        relevance: 0
                    }, A.C_LINE_COMMENT_MODE, K, X, I, J, A.C_NUMBER_MODE]
                }, K]
            }, {
                className: "class",
                beginKeywords: "class interface trait",
                end: /[:\{(]|$/,
                excludeEnd: !0,
                illegal: "extends implements",
                contains: [{
                    beginKeywords: "public protected internal private constructor"
                }, A.UNDERSCORE_TITLE_MODE, {
                    className: "type",
                    begin: /</,
                    end: />/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    relevance: 0
                }, {
                    className: "type",
                    begin: /[,:]\s*/,
                    end: /[<\(,]|$/,
                    excludeBegin: !0,
                    returnEnd: !0
                }, X, I]
            }, J, {
                className: "meta",
                begin: "^#!/usr/bin/env",
                end: "$",
                illegal: `
`
            }, W]
        }
    }
    En0.exports = Fa9
});
