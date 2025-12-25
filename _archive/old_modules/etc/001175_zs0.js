var zs0 = U((Gx7, Es0) => {
    function As9(A) {
        let Q = {
                className: "string",
                contains: [A.BACKSLASH_ESCAPE],
                variants: [A.inherit(A.APOS_STRING_MODE, {
                    illegal: null
                }), A.inherit(A.QUOTE_STRING_MODE, {
                    illegal: null
                })]
            },
            B = A.UNDERSCORE_TITLE_MODE,
            G = {
                variants: [A.BINARY_NUMBER_MODE, A.C_NUMBER_MODE]
            },
            Z = "namespace class interface use extends function return abstract final public protected private static deprecated throw try catch Exception echo empty isset instanceof unset let var new const self require if else elseif switch case default do while loop for continue break likely unlikely __LINE__ __FILE__ __DIR__ __FUNCTION__ __CLASS__ __TRAIT__ __METHOD__ __NAMESPACE__ array boolean float double integer object resource string char long unsigned bool int uint ulong uchar true false null undefined";
        return {
            name: "Zephir",
            aliases: ["zep"],
            keywords: Z,
            contains: [A.C_LINE_COMMENT_MODE, A.COMMENT(/\/\*/, /\*\//, {
                contains: [{
                    className: "doctag",
                    begin: /@[A-Za-z]+/
                }]
            }), {
                className: "string",
                begin: /<<<['"]?\w+['"]?$/,
                end: /^\w+;/,
                contains: [A.BACKSLASH_ESCAPE]
            }, {
                begin: /(::|->)+[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*/
            }, {
                className: "function",
                beginKeywords: "function fn",
                end: /[;{]/,
                excludeEnd: !0,
                illegal: /\$|\[|%/,
                contains: [B, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    keywords: Z,
                    contains: ["self", A.C_BLOCK_COMMENT_MODE, Q, G]
                }]
            }, {
                className: "class",
                beginKeywords: "class interface",
                end: /\{/,
                excludeEnd: !0,
                illegal: /[:($"]/,
                contains: [{
                    beginKeywords: "extends implements"
                }, B]
            }, {
                beginKeywords: "namespace",
                end: /;/,
                illegal: /[.']/,
                contains: [B]
            }, {
                beginKeywords: "use",
                end: /;/,
                contains: [B]
            }, {
                begin: /=>/
            }, Q, G]
        }
    }
    Es0.exports = As9
});
