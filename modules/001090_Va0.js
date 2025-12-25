var Va0 = U((kP7, Ka0) => {
    function sa9(A) {
        return {
            name: "Mojolicious",
            subLanguage: "xml",
            contains: [{
                className: "meta",
                begin: "^__(END|DATA)__$"
            }, {
                begin: "^\\s*%{1,2}={0,2}",
                end: "$",
                subLanguage: "perl"
            }, {
                begin: "<%{1,2}={0,2}",
                end: "={0,1}%>",
                subLanguage: "perl",
                excludeBegin: !0,
                excludeEnd: !0
            }]
        }
    }
    Ka0.exports = sa9
});
