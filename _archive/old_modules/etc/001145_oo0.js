var oo0 = U((_S7, ao0) => {
    function Br9(A) {
        let Q = ["add", "and", "cmp", "cmpg", "cmpl", "const", "div", "double", "float", "goto", "if", "int", "long", "move", "mul", "neg", "new", "nop", "not", "or", "rem", "return", "shl", "shr", "sput", "sub", "throw", "ushr", "xor"],
            B = ["aget", "aput", "array", "check", "execute", "fill", "filled", "goto/16", "goto/32", "iget", "instance", "invoke", "iput", "monitor", "packed", "sget", "sparse"],
            G = ["transient", "constructor", "abstract", "final", "synthetic", "public", "private", "protected", "static", "bridge", "system"];
        return {
            name: "Smali",
            contains: [{
                className: "string",
                begin: '"',
                end: '"',
                relevance: 0
            }, A.COMMENT("#", "$", {
                relevance: 0
            }), {
                className: "keyword",
                variants: [{
                    begin: "\\s*\\.end\\s[a-zA-Z0-9]*"
                }, {
                    begin: "^[ ]*\\.[a-zA-Z]*",
                    relevance: 0
                }, {
                    begin: "\\s:[a-zA-Z_0-9]*",
                    relevance: 0
                }, {
                    begin: "\\s(" + G.join("|") + ")"
                }]
            }, {
                className: "built_in",
                variants: [{
                    begin: "\\s(" + Q.join("|") + ")\\s"
                }, {
                    begin: "\\s(" + Q.join("|") + ")((-|/)[a-zA-Z0-9]+)+\\s",
                    relevance: 10
                }, {
                    begin: "\\s(" + B.join("|") + ")((-|/)[a-zA-Z0-9]+)*\\s",
                    relevance: 10
                }]
            }, {
                className: "class",
                begin: `L[^(;:
]*;`,
                relevance: 0
            }, {
                begin: "[vp][0-9]+"
            }]
        }
    }
    ao0.exports = Br9
});
