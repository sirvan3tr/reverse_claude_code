var Ei0 = U((pT7, Fi0) => {
    function $n9(A) {
        return {
            name: "Gherkin",
            aliases: ["feature"],
            keywords: "Feature Background Ability Business Need Scenario Scenarios Scenario Outline Scenario Template Examples Given And Then But When",
            contains: [{
                className: "symbol",
                begin: "\\*",
                relevance: 0
            }, {
                className: "meta",
                begin: "@[^@\\s]+"
            }, {
                begin: "\\|",
                end: "\\|\\w*$",
                contains: [{
                    className: "string",
                    begin: "[^|]+"
                }]
            }, {
                className: "variable",
                begin: "<",
                end: ">"
            }, A.HASH_COMMENT_MODE, {
                className: "string",
                begin: '"""',
                end: '"""'
            }, A.QUOTE_STRING_MODE]
        }
    }
    Fi0.exports = $n9
});
