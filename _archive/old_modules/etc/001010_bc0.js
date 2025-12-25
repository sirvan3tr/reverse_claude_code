var bc0 = U((AT7, kc0) => {
    function Bi9(A) {
        let Q = "div mod in and or not xor asserterror begin case do downto else end exit for if of repeat then to until while with var",
            B = "false true",
            G = [A.C_LINE_COMMENT_MODE, A.COMMENT(/\{/, /\}/, {
                relevance: 0
            }), A.COMMENT(/\(\*/, /\*\)/, {
                relevance: 10
            })],
            Z = {
                className: "string",
                begin: /'/,
                end: /'/,
                contains: [{
                    begin: /''/
                }]
            },
            Y = {
                className: "string",
                begin: /(#\d+)+/
            },
            J = {
                className: "number",
                begin: "\\b\\d+(\\.\\d+)?(DT|D|T)",
                relevance: 0
            },
            X = {
                className: "string",
                begin: '"',
                end: '"'
            },
            I = {
                className: "function",
                beginKeywords: "procedure",
                end: /[:;]/,
                keywords: "procedure|10",
                contains: [A.TITLE_MODE, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    keywords: Q,
                    contains: [Z, Y]
                }].concat(G)
            },
            W = {
                className: "class",
                begin: "OBJECT (Table|Form|Report|Dataport|Codeunit|XMLport|MenuSuite|Page|Query) (\\d+) ([^\\r\\n]+)",
                returnBegin: !0,
                contains: [A.TITLE_MODE, I]
            };
        return {
            name: "C/AL",
            case_insensitive: !0,
            keywords: {
                keyword: Q,
                literal: "false true"
            },
            illegal: /\/\*/,
            contains: [Z, Y, J, X, A.NUMBER_MODE, W, I]
        }
    }
    kc0.exports = Bi9
});
