var nl0 = U((xT7, il0) => {
    function Bn9(A) {
        return {
            name: "ERB",
            subLanguage: "xml",
            contains: [A.COMMENT("<%#", "%>"), {
                begin: "<%[%=-]?",
                end: "[%-]?%>",
                subLanguage: "ruby",
                excludeBegin: !0,
                excludeEnd: !0
            }]
        }
    }
    il0.exports = Bn9
});
