var si0 = U((YP7, ri0) => {
    function ai0(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function in9(A) {
        return oi0("(?=", A, ")")
    }

    function oi0(...A) {
        return A.map((B) => ai0(B)).join("")
    }

    function nn9(...A) {
        return "(" + A.map((B) => ai0(B)).join("|") + ")"
    }

    function an9(A) {
        let Q = {
                className: "number",
                relevance: 0,
                variants: [{
                    begin: /([+-]+)?[\d]+_[\d_]+/
                }, {
                    begin: A.NUMBER_RE
                }]
            },
            B = A.COMMENT();
        B.variants = [{
            begin: /;/,
            end: /$/
        }, {
            begin: /#/,
            end: /$/
        }];
        let G = {
                className: "variable",
                variants: [{
                    begin: /\$[\w\d"][\w\d_]*/
                }, {
                    begin: /\$\{(.*?)\}/
                }]
            },
            Z = {
                className: "literal",
                begin: /\bon|off|true|false|yes|no\b/
            },
            Y = {
                className: "string",
                contains: [A.BACKSLASH_ESCAPE],
                variants: [{
                    begin: "'''",
                    end: "'''",
                    relevance: 10
                }, {
                    begin: '"""',
                    end: '"""',
                    relevance: 10
                }, {
                    begin: '"',
                    end: '"'
                }, {
                    begin: "'",
                    end: "'"
                }]
            },
            J = {
                begin: /\[/,
                end: /\]/,
                contains: [B, Z, G, Y, Q, "self"],
                relevance: 0
            },
            K = nn9(/[A-Za-z0-9_-]+/, /"(\\"|[^"])*"/, /'[^']*'/),
            V = oi0(K, "(\\s*\\.\\s*", K, ")*", in9(/\s*=\s*[^#\s]/));
        return {
            name: "TOML, also INI",
            aliases: ["toml"],
            case_insensitive: !0,
            illegal: /\S/,
            contains: [B, {
                className: "section",
                begin: /\[+/,
                end: /\]+/
            }, {
                begin: V,
                className: "attr",
                starts: {
                    end: /$/,
                    contains: [B, J, Z, G, Y, Q]
                }
            }]
        }
    }
    ri0.exports = an9
});
