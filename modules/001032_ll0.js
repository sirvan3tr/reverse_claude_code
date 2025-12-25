var ll0 = U((ST7, cl0) => {
    function ei9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function An9(A) {
        return pl0("(?=", A, ")")
    }

    function pl0(...A) {
        return A.map((B) => ei9(B)).join("")
    }

    function Qn9(A) {
        let B = {
                keyword: "and then defined module in return redo if BEGIN retry end for self when next until do begin unless END rescue else break undef not super class case require yield alias while ensure elsif or include attr_reader attr_writer attr_accessor __FILE__",
                built_in: "proc lambda",
                literal: "true false nil"
            },
            G = {
                className: "doctag",
                begin: "@[A-Za-z]+"
            },
            Z = {
                begin: "#<",
                end: ">"
            },
            Y = [A.COMMENT("#", "$", {
                contains: [G]
            }), A.COMMENT("^=begin", "^=end", {
                contains: [G],
                relevance: 10
            }), A.COMMENT("^__END__", "\\n$")],
            J = {
                className: "subst",
                begin: /#\{/,
                end: /\}/,
                keywords: B
            },
            X = {
                className: "string",
                contains: [A.BACKSLASH_ESCAPE, J],
                variants: [{
                    begin: /'/,
                    end: /'/
                }, {
                    begin: /"/,
                    end: /"/
                }, {
                    begin: /`/,
                    end: /`/
                }, {
                    begin: /%[qQwWx]?\(/,
                    end: /\)/
                }, {
                    begin: /%[qQwWx]?\[/,
                    end: /\]/
                }, {
                    begin: /%[qQwWx]?\{/,
                    end: /\}/
                }, {
                    begin: /%[qQwWx]?</,
                    end: />/
                }, {
                    begin: /%[qQwWx]?\//,
                    end: /\//
                }, {
                    begin: /%[qQwWx]?%/,
                    end: /%/
                }, {
                    begin: /%[qQwWx]?-/,
                    end: /-/
                }, {
                    begin: /%[qQwWx]?\|/,
                    end: /\|/
                }, {
                    begin: /\B\?(\\\d{1,3})/
                }, {
                    begin: /\B\?(\\x[A-Fa-f0-9]{1,2})/
                }, {
                    begin: /\B\?(\\u\{?[A-Fa-f0-9]{1,6}\}?)/
                }, {
                    begin: /\B\?(\\M-\\C-|\\M-\\c|\\c\\M-|\\M-|\\C-\\M-)[\x20-\x7e]/
                }, {
                    begin: /\B\?\\(c|C-)[\x20-\x7e]/
                }, {
                    begin: /\B\?\\?\S/
                }, {
                    begin: /<<[-~]?'?(\w+)\n(?:[^\n]*\n)*?\s*\1\b/,
                    returnBegin: !0,
                    contains: [{
                        begin: /<<[-~]?'?/
                    }, A.END_SAME_AS_BEGIN({
                        begin: /(\w+)/,
                        end: /(\w+)/,
                        contains: [A.BACKSLASH_ESCAPE, J]
                    })]
                }]
            },
            I = "[1-9](_?[0-9])*|0",
            W = "[0-9](_?[0-9])*",
            K = {
                className: "number",
                relevance: 0,
                variants: [{
                    begin: "\\b([1-9](_?[0-9])*|0)(\\.([0-9](_?[0-9])*))?([eE][+-]?([0-9](_?[0-9])*)|r)?i?\\b"
                }, {
                    begin: "\\b0[dD][0-9](_?[0-9])*r?i?\\b"
                }, {
                    begin: "\\b0[bB][0-1](_?[0-1])*r?i?\\b"
                }, {
                    begin: "\\b0[oO][0-7](_?[0-7])*r?i?\\b"
                }, {
                    begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*r?i?\\b"
                }, {
                    begin: "\\b0(_?[0-7])+r?i?\\b"
                }]
            },
            V = {
                className: "params",
                begin: "\\(",
                end: "\\)",
                endsParent: !0,
                keywords: B
            },
            H = [X, {
                className: "class",
                beginKeywords: "class module",
                end: "$|;",
                illegal: /=/,
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: "[A-Za-z_]\\w*(::\\w+)*(\\?|!)?"
                }), {
                    begin: "<\\s*",
                    contains: [{
                        begin: "(" + A.IDENT_RE + "::)?" + A.IDENT_RE,
                        relevance: 0
                    }]
                }].concat(Y)
            }, {
                className: "function",
                begin: pl0(/def\s+/, An9("([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)\\s*(\\(|;|$)")),
                relevance: 0,
                keywords: "def",
                end: "$|;",
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)"
                }), V].concat(Y)
            }, {
                begin: A.IDENT_RE + "::"
            }, {
                className: "symbol",
                begin: A.UNDERSCORE_IDENT_RE + "(!|\\?)?:",
                relevance: 0
            }, {
                className: "symbol",
                begin: ":(?!\\s)",
                contains: [X, {
                    begin: "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)"
                }],
                relevance: 0
            }, K, {
                className: "variable",
                begin: "(\\$\\W)|((\\$|@@?)(\\w+))(?=[^@$?])(?![A-Za-z])(?![@$?'])"
            }, {
                className: "params",
                begin: /\|/,
                end: /\|/,
                relevance: 0,
                keywords: B
            }, {
                begin: "(" + A.RE_STARTERS_RE + "|unless)\\s*",
                keywords: "unless",
                contains: [{
                    className: "regexp",
                    contains: [A.BACKSLASH_ESCAPE, J],
                    illegal: /\n/,
                    variants: [{
                        begin: "/",
                        end: "/[a-z]*"
                    }, {
                        begin: /%r\{/,
                        end: /\}[a-z]*/
                    }, {
                        begin: "%r\\(",
                        end: "\\)[a-z]*"
                    }, {
                        begin: "%r!",
                        end: "![a-z]*"
                    }, {
                        begin: "%r\\[",
                        end: "\\][a-z]*"
                    }]
                }].concat(Z, Y),
                relevance: 0
            }].concat(Z, Y);
        J.contains = H, V.contains = H;
        let D = "[>?]>",
            F = "[\\w#]+\\(\\w+\\):\\d+:\\d+>",
            E = "(\\w+-)?\\d+\\.\\d+\\.\\d+(p\\d+)?[^\\d][^>]+>",
            z = [{
                begin: /^\s*=>/,
                starts: {
                    end: "$",
                    contains: H
                }
            }, {
                className: "meta",
                begin: "^(" + D + "|" + F + "|" + E + ")(?=[ ])",
                starts: {
                    end: "$",
                    contains: H
                }
            }];
        return Y.unshift(Z), {
            name: "Ruby",
            aliases: ["rb", "gemspec", "podspec", "thor", "irb"],
            keywords: B,
            illegal: /\/\*/,
            contains: [A.SHEBANG({
                binary: "ruby"
            })].concat(z).concat(Y).concat(H)
        }
    }
    cl0.exports = Qn9
});
