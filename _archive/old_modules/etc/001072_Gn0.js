var Gn0 = U((IP7, Bn0) => {
    var T3A = "[0-9](_*[0-9])*",
        UuA = `\\.(${T3A})`,
        wuA = "[0-9a-fA-F](_*[0-9a-fA-F])*",
        tn9 = {
            className: "number",
            variants: [{
                begin: `(\\b(${T3A})((${UuA})|\\.)?|(${UuA}))[eE][+-]?(${T3A})[fFdD]?\\b`
            }, {
                begin: `\\b(${T3A})((${UuA})[fFdD]?\\b|\\.([fFdD]\\b)?)`
            }, {
                begin: `(${UuA})[fFdD]?\\b`
            }, {
                begin: `\\b(${T3A})[fFdD]\\b`
            }, {
                begin: `\\b0[xX]((${wuA})\\.?|(${wuA})?\\.(${wuA}))[pP][+-]?(${T3A})[fFdD]?\\b`
            }, {
                begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b"
            }, {
                begin: `\\b0[xX](${wuA})[lL]?\\b`
            }, {
                begin: "\\b0(_*[0-7])*[lL]?\\b"
            }, {
                begin: "\\b0[bB][01](_*[01])*[lL]?\\b"
            }],
            relevance: 0
        };

    function en9(A) {
        var Q = "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*",
            B = Q + "(<" + Q + "(\\s*,\\s*" + Q + ")*>)?",
            G = "false synchronized int abstract float private char boolean var static null if const for true while long strictfp finally protected import native final void enum else break transient catch instanceof byte super volatile case assert short package default double public try this switch continue throws protected public private module requires exports do",
            Z = {
                className: "meta",
                begin: "@" + Q,
                contains: [{
                    begin: /\(/,
                    end: /\)/,
                    contains: ["self"]
                }]
            };
        let Y = tn9;
        return {
            name: "Java",
            aliases: ["jsp"],
            keywords: G,
            illegal: /<\/|#/,
            contains: [A.COMMENT("/\\*\\*", "\\*/", {
                relevance: 0,
                contains: [{
                    begin: /\w+@/,
                    relevance: 0
                }, {
                    className: "doctag",
                    begin: "@[A-Za-z]+"
                }]
            }), {
                begin: /import java\.[a-z]+\./,
                keywords: "import",
                relevance: 2
            }, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, {
                className: "class",
                beginKeywords: "class interface enum",
                end: /[{;=]/,
                excludeEnd: !0,
                relevance: 1,
                keywords: "class interface enum",
                illegal: /[:"\[\]]/,
                contains: [{
                    beginKeywords: "extends implements"
                }, A.UNDERSCORE_TITLE_MODE]
            }, {
                beginKeywords: "new throw return else",
                relevance: 0
            }, {
                className: "class",
                begin: "record\\s+" + A.UNDERSCORE_IDENT_RE + "\\s*\\(",
                returnBegin: !0,
                excludeEnd: !0,
                end: /[{;=]/,
                keywords: G,
                contains: [{
                    beginKeywords: "record"
                }, {
                    begin: A.UNDERSCORE_IDENT_RE + "\\s*\\(",
                    returnBegin: !0,
                    relevance: 0,
                    contains: [A.UNDERSCORE_TITLE_MODE]
                }, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    keywords: G,
                    relevance: 0,
                    contains: [A.C_BLOCK_COMMENT_MODE]
                }, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
            }, {
                className: "function",
                begin: "(" + B + "\\s+)+" + A.UNDERSCORE_IDENT_RE + "\\s*\\(",
                returnBegin: !0,
                end: /[{;=]/,
                excludeEnd: !0,
                keywords: G,
                contains: [{
                    begin: A.UNDERSCORE_IDENT_RE + "\\s*\\(",
                    returnBegin: !0,
                    relevance: 0,
                    contains: [A.UNDERSCORE_TITLE_MODE]
                }, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    keywords: G,
                    relevance: 0,
                    contains: [Z, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, Y, A.C_BLOCK_COMMENT_MODE]
                }, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
            }, Y, Z]
        }
    }
    Bn0.exports = en9
});
