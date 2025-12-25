var Go0 = U((ZS7, Bo0) => {
    function wo9(A) {
        let Q = {
                begin: /[a-z][A-Za-z0-9_]*/,
                relevance: 0
            },
            B = {
                className: "symbol",
                variants: [{
                    begin: /[A-Z][a-zA-Z0-9_]*/
                }, {
                    begin: /_[A-Za-z0-9_]*/
                }],
                relevance: 0
            },
            G = {
                begin: /\(/,
                end: /\)/,
                relevance: 0
            },
            Z = {
                begin: /\[/,
                end: /\]/
            },
            Y = {
                className: "comment",
                begin: /%/,
                end: /$/,
                contains: [A.PHRASAL_WORDS_MODE]
            },
            J = {
                className: "string",
                begin: /`/,
                end: /`/,
                contains: [A.BACKSLASH_ESCAPE]
            },
            X = {
                className: "string",
                begin: /0'(\\'|.)/
            },
            I = {
                className: "string",
                begin: /0'\\s/
            },
            K = [Q, B, G, {
                begin: /:-/
            }, Z, Y, A.C_BLOCK_COMMENT_MODE, A.QUOTE_STRING_MODE, A.APOS_STRING_MODE, J, X, I, A.C_NUMBER_MODE];
        return G.contains = K, Z.contains = K, {
            name: "Prolog",
            contains: K.concat([{
                begin: /\.$/
            }])
        }
    }
    Bo0.exports = wo9
});
