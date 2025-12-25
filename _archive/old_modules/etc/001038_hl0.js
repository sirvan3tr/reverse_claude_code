var hl0 = U((jT7, fl0) => {
    function ri9(A) {
        let Q = A.COMMENT(/\(\*/, /\*\)/),
            B = {
                className: "attribute",
                begin: /^[ ]*[a-zA-Z]+([\s_-]+[a-zA-Z]+)*/
            },
            Z = {
                begin: /=/,
                end: /[.;]/,
                contains: [Q, {
                    className: "meta",
                    begin: /\?.*\?/
                }, {
                    className: "string",
                    variants: [A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, {
                        begin: "`",
                        end: "`"
                    }]
                }]
            };
        return {
            name: "Extended Backus-Naur Form",
            illegal: /\S/,
            contains: [Q, B, Z]
        }
    }
    fl0.exports = ri9
});
