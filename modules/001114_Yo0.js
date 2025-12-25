var Yo0 = U((YS7, Zo0) => {
    function qo9(A) {
        var Q = "[ \\t\\f]*",
            B = "[ \\t\\f]+",
            G = Q + "[:=]" + Q,
            Z = B,
            Y = "(" + G + "|" + Z + ")",
            J = "([^\\\\\\W:= \\t\\f\\n]|\\\\.)+",
            X = "([^\\\\:= \\t\\f\\n]|\\\\.)+",
            I = {
                end: Y,
                relevance: 0,
                starts: {
                    className: "string",
                    end: /$/,
                    relevance: 0,
                    contains: [{
                        begin: "\\\\\\\\"
                    }, {
                        begin: "\\\\\\n"
                    }]
                }
            };
        return {
            name: ".properties",
            case_insensitive: !0,
            illegal: /\S/,
            contains: [A.COMMENT("^\\s*[!#]", "$"), {
                returnBegin: !0,
                variants: [{
                    begin: J + G,
                    relevance: 1
                }, {
                    begin: J + Z,
                    relevance: 0
                }],
                contains: [{
                    className: "attr",
                    begin: J,
                    endsParent: !0,
                    relevance: 0
                }],
                starts: I
            }, {
                begin: X + Y,
                returnBegin: !0,
                relevance: 0,
                contains: [{
                    className: "meta",
                    begin: X,
                    endsParent: !0,
                    relevance: 0
                }],
                starts: I
            }, {
                className: "attr",
                relevance: 0,
                begin: X + Q + "$"
            }]
        }
    }
    Zo0.exports = qo9
});
