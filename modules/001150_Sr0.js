var Sr0 = U((mS7, Pr0) => {
    function jr9(A) {
        return {
            name: "Test Anything Protocol",
            case_insensitive: !0,
            contains: [A.HASH_COMMENT_MODE, {
                className: "meta",
                variants: [{
                    begin: "^TAP version (\\d+)$"
                }, {
                    begin: "^1\\.\\.(\\d+)$"
                }]
            }, {
                begin: /---$/,
                end: "\\.\\.\\.$",
                subLanguage: "yaml",
                relevance: 0
            }, {
                className: "number",
                begin: " (\\d+) "
            }, {
                className: "symbol",
                variants: [{
                    begin: "^ok"
                }, {
                    begin: "^not ok"
                }]
            }]
        }
    }
    Pr0.exports = jr9
});
