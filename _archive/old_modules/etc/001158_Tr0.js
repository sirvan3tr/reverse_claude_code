var Tr0 = U((uS7, jr0) => {
    function _r9(A) {
        var Q = "true false yes no null",
            B = "[\\w#;/?:@&=+$,.~*'()[\\]]+",
            G = {
                className: "attr",
                variants: [{
                    begin: "\\w[\\w :\\/.-]*:(?=[ \t]|$)"
                }, {
                    begin: '"\\w[\\w :\\/.-]*":(?=[ \t]|$)'
                }, {
                    begin: "'\\w[\\w :\\/.-]*':(?=[ \t]|$)"
                }]
            },
            Z = {
                className: "template-variable",
                variants: [{
                    begin: /\{\{/,
                    end: /\}\}/
                }, {
                    begin: /%\{/,
                    end: /\}/
                }]
            },
            Y = {
                className: "string",
                relevance: 0,
                variants: [{
                    begin: /'/,
                    end: /'/
                }, {
                    begin: /"/,
                    end: /"/
                }, {
                    begin: /\S+/
                }],
                contains: [A.BACKSLASH_ESCAPE, Z]
            },
            J = A.inherit(Y, {
                variants: [{
                    begin: /'/,
                    end: /'/
                }, {
                    begin: /"/,
                    end: /"/
                }, {
                    begin: /[^\s,{}[\]]+/
                }]
            }),
            X = "[0-9]{4}(-[0-9][0-9]){0,2}",
            I = "([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?",
            W = "(\\.[0-9]*)?",
            K = "([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?",
            V = {
                className: "number",
                begin: "\\b" + X + I + W + K + "\\b"
            },
            H = {
                end: ",",
                endsWithParent: !0,
                excludeEnd: !0,
                keywords: Q,
                relevance: 0
            },
            D = {
                begin: /\{/,
                end: /\}/,
                contains: [H],
                illegal: "\\n",
                relevance: 0
            },
            F = {
                begin: "\\[",
                end: "\\]",
                contains: [H],
                illegal: "\\n",
                relevance: 0
            },
            E = [G, {
                className: "meta",
                begin: "^---\\s*$",
                relevance: 10
            }, {
                className: "string",
                begin: "[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"
            }, {
                begin: "<%[%=-]?",
                end: "[%-]?%>",
                subLanguage: "ruby",
                excludeBegin: !0,
                excludeEnd: !0,
                relevance: 0
            }, {
                className: "type",
                begin: "!\\w+!" + B
            }, {
                className: "type",
                begin: "!<" + B + ">"
            }, {
                className: "type",
                begin: "!" + B
            }, {
                className: "type",
                begin: "!!" + B
            }, {
                className: "meta",
                begin: "&" + A.UNDERSCORE_IDENT_RE + "$"
            }, {
                className: "meta",
                begin: "\\*" + A.UNDERSCORE_IDENT_RE + "$"
            }, {
                className: "bullet",
                begin: "-(?=[ ]|$)",
                relevance: 0
            }, A.HASH_COMMENT_MODE, {
                beginKeywords: Q,
                keywords: {
                    literal: Q
                }
            }, V, {
                className: "number",
                begin: A.C_NUMBER_RE + "\\b",
                relevance: 0
            }, D, F, Y],
            z = [...E];
        return z.pop(), z.push(J), H.contains = z, {
            name: "YAML",
            case_insensitive: !0,
            aliases: ["yml"],
            contains: E
        }
    }
    jr0.exports = _r9
});
