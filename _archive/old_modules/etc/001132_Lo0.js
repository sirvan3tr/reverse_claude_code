var Lo0 = U((FS7, No0) => {
    function fo9(A) {
        function Q(R) {
            return R.map(function(j) {
                return j.split("").map(function(P) {
                    return "\\" + P
                }).join("")
            }).join("|")
        }
        let B = "~?[a-z$_][0-9a-zA-Z$_]*",
            G = "`?[A-Z$_][0-9a-zA-Z$_]*",
            Z = "'?[a-z$_][0-9a-z$_]*",
            Y = "\\s*:\\s*[a-z$_][0-9a-z$_]*(\\(\\s*(" + Z + "\\s*(," + Z + "\\s*)*)?\\))?",
            J = B + "(" + Y + "){0,2}",
            X = "(" + Q(["||", "++", "**", "+.", "*", "/", "*.", "/.", "..."]) + "|\\|>|&&|==|===)",
            I = "\\s+" + X + "\\s+",
            W = {
                keyword: "and as asr assert begin class constraint do done downto else end exception external for fun function functor if in include inherit initializer land lazy let lor lsl lsr lxor match method mod module mutable new nonrec object of open or private rec sig struct then to try type val virtual when while with",
                built_in: "array bool bytes char exn|5 float int int32 int64 list lazy_t|5 nativeint|5 ref string unit ",
                literal: "true false"
            },
            K = "\\b(0[xX][a-fA-F0-9_]+[Lln]?|0[oO][0-7_]+[Lln]?|0[bB][01_]+[Lln]?|[0-9][0-9_]*([Lln]|(\\.[0-9_]*)?([eE][-+]?[0-9_]+)?)?)",
            V = {
                className: "number",
                relevance: 0,
                variants: [{
                    begin: K
                }, {
                    begin: "\\(-" + K + "\\)"
                }]
            },
            H = {
                className: "operator",
                relevance: 0,
                begin: X
            },
            D = [{
                className: "identifier",
                relevance: 0,
                begin: B
            }, H, V],
            F = [A.QUOTE_STRING_MODE, H, {
                className: "module",
                begin: "\\b" + G,
                returnBegin: !0,
                end: ".",
                contains: [{
                    className: "identifier",
                    begin: G,
                    relevance: 0
                }]
            }],
            E = [{
                className: "module",
                begin: "\\b" + G,
                returnBegin: !0,
                end: ".",
                relevance: 0,
                contains: [{
                    className: "identifier",
                    begin: G,
                    relevance: 0
                }]
            }],
            z = {
                begin: B,
                end: "(,|\\n|\\))",
                relevance: 0,
                contains: [H, {
                    className: "typing",
                    begin: ":",
                    end: "(,|\\n)",
                    returnBegin: !0,
                    relevance: 0,
                    contains: E
                }]
            },
            $ = {
                className: "function",
                relevance: 0,
                keywords: W,
                variants: [{
                    begin: "\\s(\\(\\.?.*?\\)|" + B + ")\\s*=>",
                    end: "\\s*=>",
                    returnBegin: !0,
                    relevance: 0,
                    contains: [{
                        className: "params",
                        variants: [{
                            begin: B
                        }, {
                            begin: J
                        }, {
                            begin: /\(\s*\)/
                        }]
                    }]
                }, {
                    begin: "\\s\\(\\.?[^;\\|]*\\)\\s*=>",
                    end: "\\s=>",
                    returnBegin: !0,
                    relevance: 0,
                    contains: [{
                        className: "params",
                        relevance: 0,
                        variants: [z]
                    }]
                }, {
                    begin: "\\(\\.\\s" + B + "\\)\\s*=>"
                }]
            };
        F.push($);
        let L = {
                className: "constructor",
                begin: G + "\\(",
                end: "\\)",
                illegal: "\\n",
                keywords: W,
                contains: [A.QUOTE_STRING_MODE, H, {
                    className: "params",
                    begin: "\\b" + B
                }]
            },
            N = {
                className: "pattern-match",
                begin: "\\|",
                returnBegin: !0,
                keywords: W,
                end: "=>",
                relevance: 0,
                contains: [L, H, {
                    relevance: 0,
                    className: "constructor",
                    begin: G
                }]
            },
            M = {
                className: "module-access",
                keywords: W,
                returnBegin: !0,
                variants: [{
                    begin: "\\b(" + G + "\\.)+" + B
                }, {
                    begin: "\\b(" + G + "\\.)+\\(",
                    end: "\\)",
                    returnBegin: !0,
                    contains: [$, {
                        begin: "\\(",
                        end: "\\)",
                        skip: !0
                    }].concat(F)
                }, {
                    begin: "\\b(" + G + "\\.)+\\{",
                    end: /\}/
                }],
                contains: F
            };
        return E.push(M), {
            name: "ReasonML",
            aliases: ["re"],
            keywords: W,
            illegal: "(:-|:=|\\$\\{|\\+=)",
            contains: [A.COMMENT("/\\*", "\\*/", {
                illegal: "^(#,\\/\\/)"
            }), {
                className: "character",
                begin: "'(\\\\[^']+|[^'])'",
                illegal: "\\n",
                relevance: 0
            }, A.QUOTE_STRING_MODE, {
                className: "literal",
                begin: "\\(\\)",
                relevance: 0
            }, {
                className: "literal",
                begin: "\\[\\|",
                end: "\\|\\]",
                relevance: 0,
                contains: D
            }, {
                className: "literal",
                begin: "\\[",
                end: "\\]",
                relevance: 0,
                contains: D
            }, L, {
                className: "operator",
                begin: I,
                illegal: "-->",
                relevance: 0
            }, V, A.C_LINE_COMMENT_MODE, N, $, {
                className: "module-def",
                begin: "\\bmodule\\s+" + B + "\\s+" + G + "\\s+=\\s+\\{",
                end: /\}/,
                returnBegin: !0,
                keywords: W,
                relevance: 0,
                contains: [{
                    className: "module",
                    relevance: 0,
                    begin: G
                }, {
                    begin: /\{/,
                    end: /\}/,
                    skip: !0
                }].concat(F)
            }, M]
        }
    }
    No0.exports = fo9
});
