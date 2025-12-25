var go0 = U((NS7, ho0) => {
    function lo9(A) {
        let Q = {
                className: "meta",
                begin: "@[A-Za-z]+"
            },
            B = {
                className: "subst",
                variants: [{
                    begin: "\\$[A-Za-z0-9_]+"
                }, {
                    begin: /\$\{/,
                    end: /\}/
                }]
            },
            G = {
                className: "string",
                variants: [{
                    begin: '"""',
                    end: '"""'
                }, {
                    begin: '"',
                    end: '"',
                    illegal: "\\n",
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: '[a-z]+"',
                    end: '"',
                    illegal: "\\n",
                    contains: [A.BACKSLASH_ESCAPE, B]
                }, {
                    className: "string",
                    begin: '[a-z]+"""',
                    end: '"""',
                    contains: [B],
                    relevance: 10
                }]
            },
            Z = {
                className: "symbol",
                begin: "'\\w[\\w\\d_]*(?!')"
            },
            Y = {
                className: "type",
                begin: "\\b[A-Z][A-Za-z0-9_]*",
                relevance: 0
            },
            J = {
                className: "title",
                begin: /[^0-9\n\t "'(),.`{}\[\]:;][^\n\t "'(),.`{}\[\]:;]+|[^0-9\n\t "'(),.`{}\[\]:;=]/,
                relevance: 0
            },
            X = {
                className: "class",
                beginKeywords: "class object trait type",
                end: /[:={\[\n;]/,
                excludeEnd: !0,
                contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, {
                    beginKeywords: "extends with",
                    relevance: 10
                }, {
                    begin: /\[/,
                    end: /\]/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    relevance: 0,
                    contains: [Y]
                }, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    relevance: 0,
                    contains: [Y]
                }, J]
            },
            I = {
                className: "function",
                beginKeywords: "def",
                end: /[:={\[(\n;]/,
                excludeEnd: !0,
                contains: [J]
            };
        return {
            name: "Scala",
            keywords: {
                literal: "true false null",
                keyword: "type yield lazy override def with val var sealed abstract private trait object if forSome for while throw finally protected extends import final return else break new catch super class case package default try this match continue throws implicit"
            },
            contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, G, Z, Y, I, X, A.C_NUMBER_MODE, Q]
        }
    }
    ho0.exports = lo9
});
