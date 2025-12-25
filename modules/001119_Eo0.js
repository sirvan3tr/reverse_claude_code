var Eo0 = U((KS7, Fo0) => {
    function To9(A) {
        return {
            aliases: ["pycon"],
            contains: [{
                className: "meta",
                starts: {
                    end: / |$/,
                    starts: {
                        end: "$",
                        subLanguage: "python"
                    }
                },
                variants: [{
                    begin: /^>>>(?=[ ]|$)/
                }, {
                    begin: /^\.\.\.(?=[ ]|$)/
                }]
            }]
        }
    }
    Fo0.exports = To9
});
