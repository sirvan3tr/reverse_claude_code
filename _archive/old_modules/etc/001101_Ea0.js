var Ea0 = U((fP7, Fa0) => {
    function ea9(A) {
        let Q = {
                keyword: "if then not for in while do return else elseif break continue switch and or unless when class extends super local import export from using",
                literal: "true false nil",
                built_in: "_G _VERSION assert collectgarbage dofile error getfenv getmetatable ipairs load loadfile loadstring module next pairs pcall print rawequal rawget rawset require select setfenv setmetatable tonumber tostring type unpack xpcall coroutine debug io math os package string table"
            },
            B = "[A-Za-z$_][0-9A-Za-z$_]*",
            G = {
                className: "subst",
                begin: /#\{/,
                end: /\}/,
                keywords: Q
            },
            Z = [A.inherit(A.C_NUMBER_MODE, {
                starts: {
                    end: "(\\s*/)?",
                    relevance: 0
                }
            }), {
                className: "string",
                variants: [{
                    begin: /'/,
                    end: /'/,
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: /"/,
                    end: /"/,
                    contains: [A.BACKSLASH_ESCAPE, G]
                }]
            }, {
                className: "built_in",
                begin: "@__" + A.IDENT_RE
            }, {
                begin: "@" + A.IDENT_RE
            }, {
                begin: A.IDENT_RE + "\\\\" + A.IDENT_RE
            }];
        G.contains = Z;
        let Y = A.inherit(A.TITLE_MODE, {
                begin: "[A-Za-z$_][0-9A-Za-z$_]*"
            }),
            J = "(\\(.*\\)\\s*)?\\B[-=]>",
            X = {
                className: "params",
                begin: "\\([^\\(]",
                returnBegin: !0,
                contains: [{
                    begin: /\(/,
                    end: /\)/,
                    keywords: Q,
                    contains: ["self"].concat(Z)
                }]
            };
        return {
            name: "MoonScript",
            aliases: ["moon"],
            keywords: Q,
            illegal: /\/\*/,
            contains: Z.concat([A.COMMENT("--", "$"), {
                className: "function",
                begin: "^\\s*[A-Za-z$_][0-9A-Za-z$_]*\\s*=\\s*" + J,
                end: "[-=]>",
                returnBegin: !0,
                contains: [Y, X]
            }, {
                begin: /[\(,:=]\s*/,
                relevance: 0,
                contains: [{
                    className: "function",
                    begin: J,
                    end: "[-=]>",
                    returnBegin: !0,
                    contains: [X]
                }]
            }, {
                className: "class",
                beginKeywords: "class",
                end: "$",
                illegal: /[:="\[\]]/,
                contains: [{
                    beginKeywords: "extends",
                    endsWithParent: !0,
                    illegal: /[:="\[\]]/,
                    contains: [Y]
                }, Y]
            }, {
                className: "name",
                begin: "[A-Za-z$_][0-9A-Za-z$_]*:",
                end: ":",
                returnBegin: !0,
                returnEnd: !0,
                relevance: 0
            }])
        }
    }
    Fa0.exports = ea9
});
