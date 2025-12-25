var vl0 = U((RT7, yl0) => {
    function ai9(A) {
        let Q = {
                className: "string",
                variants: [A.inherit(A.QUOTE_STRING_MODE, {
                    begin: '((u8?|U)|L)?"'
                }), {
                    begin: '(u8?|U)?R"',
                    end: '"',
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: "'\\\\?.",
                    end: "'",
                    illegal: "."
                }]
            },
            B = {
                className: "number",
                variants: [{
                    begin: "\\b(\\d+(\\.\\d*)?|\\.\\d+)(u|U|l|L|ul|UL|f|F)"
                }, {
                    begin: A.C_NUMBER_RE
                }],
                relevance: 0
            },
            G = {
                className: "meta",
                begin: "#",
                end: "$",
                keywords: {
                    "meta-keyword": "if else elif endif define undef ifdef ifndef"
                },
                contains: [{
                    begin: /\\\n/,
                    relevance: 0
                }, {
                    beginKeywords: "include",
                    end: "$",
                    keywords: {
                        "meta-keyword": "include"
                    },
                    contains: [A.inherit(Q, {
                        className: "meta-string"
                    }), {
                        className: "meta-string",
                        begin: "<",
                        end: ">",
                        illegal: "\\n"
                    }]
                }, Q, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
            },
            Z = {
                className: "variable",
                begin: /&[a-z\d_]*\b/
            },
            Y = {
                className: "meta-keyword",
                begin: "/[a-z][a-z\\d-]*/"
            },
            J = {
                className: "symbol",
                begin: "^\\s*[a-zA-Z_][a-zA-Z\\d_]*:"
            },
            X = {
                className: "params",
                begin: "<",
                end: ">",
                contains: [B, Z]
            },
            I = {
                className: "class",
                begin: /[a-zA-Z_][a-zA-Z\d_@]*\s\{/,
                end: /[{;=]/,
                returnBegin: !0,
                excludeEnd: !0
            };
        return {
            name: "Device Tree",
            keywords: "",
            contains: [{
                className: "class",
                begin: "/\\s*\\{",
                end: /\};/,
                relevance: 10,
                contains: [Z, Y, J, I, X, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, B, Q]
            }, Z, Y, J, I, X, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, B, Q, G, {
                begin: A.IDENT_RE + "::",
                keywords: ""
            }]
        }
    }
    yl0.exports = ai9
});
