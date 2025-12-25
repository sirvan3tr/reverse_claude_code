var dl0 = U((PT7, ml0) => {
    function ti9(A) {
        let Q = {
                variants: [A.COMMENT("--", "$"), A.COMMENT(/\{-/, /-\}/, {
                    contains: ["self"]
                })]
            },
            B = {
                className: "type",
                begin: "\\b[A-Z][\\w']*",
                relevance: 0
            },
            G = {
                begin: "\\(",
                end: "\\)",
                illegal: '"',
                contains: [{
                    className: "type",
                    begin: "\\b[A-Z][\\w]*(\\((\\.\\.|,|\\w+)\\))?"
                }, Q]
            },
            Z = {
                begin: /\{/,
                end: /\}/,
                contains: G.contains
            },
            Y = {
                className: "string",
                begin: "'\\\\?.",
                end: "'",
                illegal: "."
            };
        return {
            name: "Elm",
            keywords: "let in if then else case of where module import exposing type alias as infix infixl infixr port effect command subscription",
            contains: [{
                beginKeywords: "port effect module",
                end: "exposing",
                keywords: "port effect module where command subscription exposing",
                contains: [G, Q],
                illegal: "\\W\\.|;"
            }, {
                begin: "import",
                end: "$",
                keywords: "import as exposing",
                contains: [G, Q],
                illegal: "\\W\\.|;"
            }, {
                begin: "type",
                end: "$",
                keywords: "type alias",
                contains: [B, G, Z, Q]
            }, {
                beginKeywords: "infix infixl infixr",
                end: "$",
                contains: [A.C_NUMBER_MODE, Q]
            }, {
                begin: "port",
                end: "$",
                keywords: "port",
                contains: [Q]
            }, Y, A.QUOTE_STRING_MODE, A.C_NUMBER_MODE, B, A.inherit(A.TITLE_MODE, {
                begin: "^[_a-z][\\w']*"
            }), Q, {
                begin: "->|<-"
            }],
            illegal: /;/
        }
    }
    ml0.exports = ti9
});
