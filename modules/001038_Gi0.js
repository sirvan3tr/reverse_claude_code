var Gi0 = U((fT7, Bi0) => {
    function Wn9(A) {
        let Q = {
                className: "string",
                begin: /'(.|\\[xXuU][a-zA-Z0-9]+)'/
            },
            B = {
                className: "string",
                variants: [{
                    begin: '"',
                    end: '"'
                }]
            },
            Z = {
                className: "function",
                beginKeywords: "def",
                end: /[:={\[(\n;]/,
                excludeEnd: !0,
                contains: [{
                    className: "title",
                    relevance: 0,
                    begin: /[^0-9\n\t "'(),.`{}\[\]:;][^\n\t "'(),.`{}\[\]:;]+|[^0-9\n\t "'(),.`{}\[\]:;=]/
                }]
            };
        return {
            name: "Flix",
            keywords: {
                literal: "true false",
                keyword: "case class def else enum if impl import in lat rel index let match namespace switch type yield with"
            },
            contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, Q, B, Z, A.C_NUMBER_MODE]
        }
    }
    Bi0.exports = Wn9
});
