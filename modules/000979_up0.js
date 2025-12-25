var up0 = U((xj7, gp0) => {
    function $l9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Ul9(...A) {
        return A.map((B) => $l9(B)).join("")
    }

    function wl9(A) {
        let Q = /[a-zA-Z_$][a-zA-Z0-9_$]*/,
            B = /([*]|[a-zA-Z_$][a-zA-Z0-9_$]*)/,
            G = {
                className: "rest_arg",
                begin: /[.]{3}/,
                end: Q,
                relevance: 10
            };
        return {
            name: "ActionScript",
            aliases: ["as"],
            keywords: {
                keyword: "as break case catch class const continue default delete do dynamic each else extends final finally for function get if implements import in include instanceof interface internal is namespace native new override package private protected public return set static super switch this throw try typeof use var void while with",
                literal: "true false null undefined"
            },
            contains: [A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, A.C_NUMBER_MODE, {
                className: "class",
                beginKeywords: "package",
                end: /\{/,
                contains: [A.TITLE_MODE]
            }, {
                className: "class",
                beginKeywords: "class interface",
                end: /\{/,
                excludeEnd: !0,
                contains: [{
                    beginKeywords: "extends implements"
                }, A.TITLE_MODE]
            }, {
                className: "meta",
                beginKeywords: "import include",
                end: /;/,
                keywords: {
                    "meta-keyword": "import include"
                }
            }, {
                className: "function",
                beginKeywords: "function",
                end: /[{;]/,
                excludeEnd: !0,
                illegal: /\S/,
                contains: [A.TITLE_MODE, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    contains: [A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, G]
                }, {
                    begin: Ul9(/:\s*/, B)
                }]
            }, A.METHOD_GUARD],
            illegal: /#/
        }
    }
    gp0.exports = wl9
});
