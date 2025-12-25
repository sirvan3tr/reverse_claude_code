var La0 = U((mP7, Na0) => {
    function Go9(A) {
        let Q = {
                keyword: "rec with let in inherit assert if else then",
                literal: "true false or and null",
                built_in: "import abort baseNameOf dirOf isNull builtins map removeAttrs throw toString derivation"
            },
            B = {
                className: "subst",
                begin: /\$\{/,
                end: /\}/,
                keywords: Q
            },
            G = {
                begin: /[a-zA-Z0-9-_]+(\s*=)/,
                returnBegin: !0,
                relevance: 0,
                contains: [{
                    className: "attr",
                    begin: /\S+/
                }]
            },
            Z = {
                className: "string",
                contains: [B],
                variants: [{
                    begin: "''",
                    end: "''"
                }, {
                    begin: '"',
                    end: '"'
                }]
            },
            Y = [A.NUMBER_MODE, A.HASH_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, Z, G];
        return B.contains = Y, {
            name: "Nix",
            aliases: ["nixos"],
            keywords: Q,
            contains: Y
        }
    }
    Na0.exports = Go9
});
