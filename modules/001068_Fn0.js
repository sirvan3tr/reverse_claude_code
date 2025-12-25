var Fn0 = U((DP7, Dn0) => {
    function Ha9(A) {
        return {
            name: "Julia REPL",
            contains: [{
                className: "meta",
                begin: /^julia>/,
                relevance: 10,
                starts: {
                    end: /^(?![ ]{6})/,
                    subLanguage: "julia"
                },
                aliases: ["jldoctest"]
            }]
        }
    }
    Dn0.exports = Ha9
});
