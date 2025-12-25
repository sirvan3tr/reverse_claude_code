var Nl0 = U((wT7, ql0) => {
    function di9(A) {
        return {
            name: "Diff",
            aliases: ["patch"],
            contains: [{
                className: "meta",
                relevance: 10,
                variants: [{
                    begin: /^@@ +-\d+,\d+ +\+\d+,\d+ +@@/
                }, {
                    begin: /^\*\*\* +\d+,\d+ +\*\*\*\*$/
                }, {
                    begin: /^--- +\d+,\d+ +----$/
                }]
            }, {
                className: "comment",
                variants: [{
                    begin: /Index: /,
                    end: /$/
                }, {
                    begin: /^index/,
                    end: /$/
                }, {
                    begin: /={3,}/,
                    end: /$/
                }, {
                    begin: /^-{3}/,
                    end: /$/
                }, {
                    begin: /^\*{3} /,
                    end: /$/
                }, {
                    begin: /^\+{3}/,
                    end: /$/
                }, {
                    begin: /^\*{15}$/
                }, {
                    begin: /^diff --git/,
                    end: /$/
                }]
            }, {
                className: "addition",
                begin: /^\+/,
                end: /$/
            }, {
                className: "deletion",
                begin: /^-/,
                end: /$/
            }, {
                className: "addition",
                begin: /^!/,
                end: /$/
            }]
        }
    }
    ql0.exports = di9
});
