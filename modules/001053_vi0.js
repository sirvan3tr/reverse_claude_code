var vi0 = U((tT7, yi0) => {
    function yn9(A) {
        let Q = {
                variants: [A.COMMENT("--", "$"), A.COMMENT(/\{-/, /-\}/, {
                    contains: ["self"]
                })]
            },
            B = {
                className: "meta",
                begin: /\{-#/,
                end: /#-\}/
            },
            G = {
                className: "meta",
                begin: "^#",
                end: "$"
            },
            Z = {
                className: "type",
                begin: "\\b[A-Z][\\w']*",
                relevance: 0
            },
            Y = {
                begin: "\\(",
                end: "\\)",
                illegal: '"',
                contains: [B, G, {
                    className: "type",
                    begin: "\\b[A-Z][\\w]*(\\((\\.\\.|,|\\w+)\\))?"
                }, A.inherit(A.TITLE_MODE, {
                    begin: "[_a-z][\\w']*"
                }), Q]
            },
            J = {
                begin: /\{/,
                end: /\}/,
                contains: Y.contains
            };
        return {
            name: "Haskell",
            aliases: ["hs"],
            keywords: "let in if then else case of where do module import hiding qualified type data newtype deriving class instance as default infix infixl infixr foreign export ccall stdcall cplusplus jvm dotnet safe unsafe family forall mdo proc rec",
            contains: [{
                beginKeywords: "module",
                end: "where",
                keywords: "module where",
                contains: [Y, Q],
                illegal: "\\W\\.|;"
            }, {
                begin: "\\bimport\\b",
                end: "$",
                keywords: "import qualified as hiding",
                contains: [Y, Q],
                illegal: "\\W\\.|;"
            }, {
                className: "class",
                begin: "^(\\s*)?(class|instance)\\b",
                end: "where",
                keywords: "class family instance where",
                contains: [Z, Y, Q]
            }, {
                className: "class",
                begin: "\\b(data|(new)?type)\\b",
                end: "$",
                keywords: "data family type newtype deriving",
                contains: [B, Z, Y, J, Q]
            }, {
                beginKeywords: "default",
                end: "$",
                contains: [Z, Y, Q]
            }, {
                beginKeywords: "infix infixl infixr",
                end: "$",
                contains: [A.C_NUMBER_MODE, Q]
            }, {
                begin: "\\bforeign\\b",
                end: "$",
                keywords: "foreign import export ccall stdcall cplusplus jvm dotnet safe unsafe",
                contains: [Z, A.QUOTE_STRING_MODE, Q]
            }, {
                className: "meta",
                begin: "#!\\/usr\\/bin\\/env runhaskell",
                end: "$"
            }, B, G, A.QUOTE_STRING_MODE, A.C_NUMBER_MODE, Z, A.inherit(A.TITLE_MODE, {
                begin: "^[_a-z][\\w']*"
            }), Q, {
                begin: "->|<-"
            }]
        }
    }
    yi0.exports = yn9
});
