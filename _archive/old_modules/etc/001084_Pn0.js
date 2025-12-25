var Pn0 = U((wP7, Tn0) => {
    function _a9(A) {
        var Q = "[a-zA-Z_\\-+\\*\\/<=>&#][a-zA-Z0-9_\\-+*\\/<=>&#!]*",
            B = "\\|[^]*?\\|",
            G = "(-|\\+)?\\d+(\\.\\d+|\\/\\d+)?((d|e|f|l|s|D|E|F|L|S)(\\+|-)?\\d+)?",
            Z = {
                className: "literal",
                begin: "\\b(t{1}|nil)\\b"
            },
            Y = {
                className: "number",
                variants: [{
                    begin: G,
                    relevance: 0
                }, {
                    begin: "#(b|B)[0-1]+(/[0-1]+)?"
                }, {
                    begin: "#(o|O)[0-7]+(/[0-7]+)?"
                }, {
                    begin: "#(x|X)[0-9a-fA-F]+(/[0-9a-fA-F]+)?"
                }, {
                    begin: "#(c|C)\\(" + G + " +" + G,
                    end: "\\)"
                }]
            },
            J = A.inherit(A.QUOTE_STRING_MODE, {
                illegal: null
            }),
            X = A.COMMENT(";", "$", {
                relevance: 0
            }),
            I = {
                begin: "\\*",
                end: "\\*"
            },
            W = {
                className: "symbol",
                begin: "[:&]" + Q
            },
            K = {
                begin: Q,
                relevance: 0
            },
            V = {
                begin: B
            },
            H = {
                begin: "\\(",
                end: "\\)",
                contains: ["self", Z, J, Y, K]
            },
            D = {
                contains: [Y, J, I, W, H, K],
                variants: [{
                    begin: "['`]\\(",
                    end: "\\)"
                }, {
                    begin: "\\(quote ",
                    end: "\\)",
                    keywords: {
                        name: "quote"
                    }
                }, {
                    begin: "'" + B
                }]
            },
            F = {
                variants: [{
                    begin: "'" + Q
                }, {
                    begin: "#'" + Q + "(::" + Q + ")*"
                }]
            },
            E = {
                begin: "\\(\\s*",
                end: "\\)"
            },
            z = {
                endsWithParent: !0,
                relevance: 0
            };
        return E.contains = [{
            className: "name",
            variants: [{
                begin: Q,
                relevance: 0
            }, {
                begin: B
            }]
        }, z], z.contains = [D, F, E, Z, Y, J, X, I, W, V, K], {
            name: "Lisp",
            illegal: /\S/,
            contains: [Y, A.SHEBANG(), Z, J, X, D, F, E, K]
        }
    }
    Tn0.exports = _a9
});
