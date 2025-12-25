var Kn0 = U((VP7, Wn0) => {
    function Ka9(A) {
        let Q = {
                literal: "true false null"
            },
            B = [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE],
            G = [A.QUOTE_STRING_MODE, A.C_NUMBER_MODE],
            Z = {
                end: ",",
                endsWithParent: !0,
                excludeEnd: !0,
                contains: G,
                keywords: Q
            },
            Y = {
                begin: /\{/,
                end: /\}/,
                contains: [{
                    className: "attr",
                    begin: /"/,
                    end: /"/,
                    contains: [A.BACKSLASH_ESCAPE],
                    illegal: "\\n"
                }, A.inherit(Z, {
                    begin: /:/
                })].concat(B),
                illegal: "\\S"
            },
            J = {
                begin: "\\[",
                end: "\\]",
                contains: [A.inherit(Z)],
                illegal: "\\S"
            };
        return G.push(Y, J), B.forEach(function(X) {
            G.push(X)
        }), {
            name: "JSON",
            contains: G,
            keywords: Q,
            illegal: "\\S"
        }
    }
    Wn0.exports = Ka9
});
