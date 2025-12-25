var _i0 = U((oT7, Ri0) => {
    function On9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Mn9(A) {
        return Rn9("(?=", A, ")")
    }

    function Rn9(...A) {
        return A.map((B) => On9(B)).join("")
    }

    function GU1(A, Q = {}) {
        return Q.variants = A, Q
    }

    function _n9(A) {
        let B = GU1([A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, A.COMMENT("/\\*\\*", "\\*/", {
                relevance: 0,
                contains: [{
                    begin: /\w+@/,
                    relevance: 0
                }, {
                    className: "doctag",
                    begin: "@[A-Za-z]+"
                }]
            })]),
            G = {
                className: "regexp",
                begin: /~?\/[^\/\n]+\//,
                contains: [A.BACKSLASH_ESCAPE]
            },
            Z = GU1([A.BINARY_NUMBER_MODE, A.C_NUMBER_MODE]),
            Y = GU1([{
                begin: /"""/,
                end: /"""/
            }, {
                begin: /'''/,
                end: /'''/
            }, {
                begin: "\\$/",
                end: "/\\$",
                relevance: 10
            }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE], {
                className: "string"
            });
        return {
            name: "Groovy",
            keywords: {
                built_in: "this super",
                literal: "true false null",
                keyword: "byte short char int long boolean float double void def as in assert trait abstract static volatile transient public private protected synchronized final class interface enum if else for while switch case break default continue throw throws try catch finally implements extends new import package return instanceof"
            },
            contains: [A.SHEBANG({
                binary: "groovy",
                relevance: 10
            }), B, Y, G, Z, {
                className: "class",
                beginKeywords: "class interface trait enum",
                end: /\{/,
                illegal: ":",
                contains: [{
                    beginKeywords: "extends implements"
                }, A.UNDERSCORE_TITLE_MODE]
            }, {
                className: "meta",
                begin: "@[A-Za-z]+",
                relevance: 0
            }, {
                className: "attr",
                begin: "[A-Za-z0-9_$]+[ \t]*:",
                relevance: 0
            }, {
                begin: /\?/,
                end: /:/,
                relevance: 0,
                contains: [B, Y, G, Z, "self"]
            }, {
                className: "symbol",
                begin: "^[ \t]*" + Mn9("[A-Za-z0-9_$]+:"),
                excludeBegin: !0,
                end: "[A-Za-z0-9_$]+:",
                relevance: 0
            }],
            illegal: /#|<\//
        }
    }
    Ri0.exports = _n9
});
