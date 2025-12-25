var Ma0 = U((dP7, Oa0) => {
    function Zo9(A) {
        return {
            name: "Node REPL",
            contains: [{
                className: "meta",
                starts: {
                    end: / |$/,
                    starts: {
                        end: "$",
                        subLanguage: "javascript"
                    }
                },
                variants: [{
                    begin: /^>(?=[ ]|$)/
                }, {
                    begin: /^\.\.\.(?=[ ]|$)/
                }]
            }]
        }
    }
    Oa0.exports = Zo9
});
