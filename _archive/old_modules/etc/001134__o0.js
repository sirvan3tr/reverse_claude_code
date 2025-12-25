var _o0 = U((zS7, Ro0) => {
    function go9(A) {
        let B = {
            className: "attribute",
            begin: /[a-zA-Z-_]+/,
            end: /\s*:/,
            excludeEnd: !0,
            starts: {
                end: ";",
                relevance: 0,
                contains: [{
                    className: "variable",
                    begin: /\.[a-zA-Z-_]+/
                }, {
                    className: "keyword",
                    begin: /\(optional\)/
                }]
            }
        };
        return {
            name: "Roboconf",
            aliases: ["graph", "instances"],
            case_insensitive: !0,
            keywords: "import",
            contains: [{
                begin: "^facet [a-zA-Z-_][^\\n{]+\\{",
                end: /\}/,
                keywords: "facet",
                contains: [B, A.HASH_COMMENT_MODE]
            }, {
                begin: "^\\s*instance of [a-zA-Z-_][^\\n{]+\\{",
                end: /\}/,
                keywords: "name count channels instance-data instance-state instance of",
                illegal: /\S/,
                contains: ["self", B, A.HASH_COMMENT_MODE]
            }, {
                begin: "^[a-zA-Z-_][^\\n{]+\\{",
                end: /\}/,
                contains: [B, A.HASH_COMMENT_MODE]
            }, A.HASH_COMMENT_MODE]
        }
    }
    Ro0.exports = go9
});
