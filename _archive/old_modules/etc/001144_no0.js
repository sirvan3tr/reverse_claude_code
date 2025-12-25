var no0 = U((RS7, io0) => {
    function Qr9(A) {
        return {
            name: "Shell Session",
            aliases: ["console"],
            contains: [{
                className: "meta",
                begin: /^\s{0,3}[/~\w\d[\]()@-]*[>%$#]/,
                starts: {
                    end: /[^\\](?=\s*$)/,
                    subLanguage: "bash"
                }
            }]
        }
    }
    io0.exports = Qr9
});
