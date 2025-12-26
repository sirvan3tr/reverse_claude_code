var Jn0 = U((WP7, Yn0) => {
    var Aa9 = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends"],
        Qa9 = ["true", "false", "null", "undefined", "NaN", "Infinity"],
        Ba9 = ["Intl", "DataView", "Number", "Math", "Date", "String", "RegExp", "Object", "Function", "Boolean", "Error", "Symbol", "Set", "Map", "WeakSet", "WeakMap", "Proxy", "Reflect", "JSON", "Promise", "Float64Array", "Int16Array", "Int32Array", "Int8Array", "Uint16Array", "Uint32Array", "Float32Array", "Array", "Uint8Array", "Uint8ClampedArray", "ArrayBuffer", "BigInt64Array", "BigUint64Array", "BigInt"],
        Ga9 = ["EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
        Za9 = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
        Ya9 = ["arguments", "this", "super", "console", "window", "document", "localStorage", "module", "global"],
        Ja9 = [].concat(Za9, Ya9, Ba9, Ga9);

    function Xa9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Zn0(A) {
        return YU1("(?=", A, ")")
    }

    function YU1(...A) {
        return A.map((B) => Xa9(B)).join("")
    }

    function Ia9(A) {
        let Q = (M, {
                after: R
            }) => {
                let j = "</" + M[0].slice(1);
                return M.input.indexOf(j, R) !== -1
            },
            B = "[A-Za-z$_][0-9A-Za-z$_]*",
            G = {
                begin: "<>",
                end: "</>"
            },
            Z = {
                begin: /<[A-Za-z0-9\\._:-]+/,
                end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
                isTrulyOpeningTag: (M, R) => {
                    let j = M[0].length + M.index,
                        P = M.input[j];
                    if (P === "<") {
                        R.ignoreMatch();
                        return
                    }
                    if (P === ">") {
                        if (!Q(M, {
                                after: j
                            })) R.ignoreMatch()
                    }
                }
            },
            Y = {
                $pattern: "[A-Za-z$_][0-9A-Za-z$_]*",
                keyword: Aa9,
                literal: Qa9,
                built_in: Ja9
            },
            J = "[0-9](_?[0-9])*",
            X = "\\.([0-9](_?[0-9])*)",
            I = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
            W = {
                className: "number",
                variants: [{
                    begin: "(\\b(0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*)((\\.([0-9](_?[0-9])*))|\\.)?|(\\.([0-9](_?[0-9])*)))[eE][+-]?([0-9](_?[0-9])*)\\b"
                }, {
                    begin: "\\b(0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*)\\b((\\.([0-9](_?[0-9])*))\\b|\\.)?|(\\.([0-9](_?[0-9])*))\\b"
                }, {
                    begin: "\\b(0|[1-9](_?[0-9])*)n\\b"
                }, {
                    begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
                }, {
                    begin: "\\b0[bB][0-1](_?[0-1])*n?\\b"
                }, {
                    begin: "\\b0[oO][0-7](_?[0-7])*n?\\b"
                }, {
                    begin: "\\b0[0-7]+n?\\b"
                }],
                relevance: 0
            },
            K = {
                className: "subst",
                begin: "\\$\\{",
                end: "\\}",
                keywords: Y,
                contains: []
            },
            V = {
                begin: "html`",
                end: "",
                starts: {
                    end: "`",
                    returnEnd: !1,
                    contains: [A.BACKSLASH_ESCAPE, K],
                    subLanguage: "xml"
                }
            },
            H = {
                begin: "css`",
                end: "",
                starts: {
                    end: "`",
                    returnEnd: !1,
                    contains: [A.BACKSLASH_ESCAPE, K],
                    subLanguage: "css"
                }
            },
            D = {
                className: "string",
                begin: "`",
                end: "`",
                contains: [A.BACKSLASH_ESCAPE, K]
            },
            E = {
                className: "comment",
                variants: [A.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
                    relevance: 0,
                    contains: [{
                        className: "doctag",
                        begin: "@[A-Za-z]+",
                        contains: [{
                            className: "type",
                            begin: "\\{",
                            end: "\\}",
                            relevance: 0
                        }, {
                            className: "variable",
                            begin: "[A-Za-z$_][0-9A-Za-z$_]*(?=\\s*(-)|$)",
                            endsParent: !0,
                            relevance: 0
                        }, {
                            begin: /(?=[^\n])\s/,
                            relevance: 0
                        }]
                    }]
                }), A.C_BLOCK_COMMENT_MODE, A.C_LINE_COMMENT_MODE]
            },
            z = [A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, V, H, D, W, A.REGEXP_MODE];
        K.contains = z.concat({
            begin: /\{/,
            end: /\}/,
            keywords: Y,
            contains: ["self"].concat(z)
        });
        let $ = [].concat(E, K.contains),
            L = $.concat([{
                begin: /\(/,
                end: /\)/,
                keywords: Y,
                contains: ["self"].concat($)
            }]),
            N = {
                className: "params",
                begin: /\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Y,
                contains: L
            };
        return {
            name: "Javascript",
            aliases: ["js", "jsx", "mjs", "cjs"],
            keywords: Y,
            exports: {
                PARAMS_CONTAINS: L
            },
            illegal: /#(?![$_A-z])/,
            contains: [A.SHEBANG({
                label: "shebang",
                binary: "node",
                relevance: 5
            }), {
                label: "use_strict",
                className: "meta",
                relevance: 10,
                begin: /^\s*['"]use (strict|asm)['"]/
            }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, V, H, D, E, W, {
                begin: YU1(/[{,\n]\s*/, Zn0(YU1(/(((\/\/.*$)|(\/\*(\*[^/]|[^*])*\*\/))\s*)*/, "[A-Za-z$_][0-9A-Za-z$_]*\\s*:"))),
                relevance: 0,
                contains: [{
                    className: "attr",
                    begin: "[A-Za-z$_][0-9A-Za-z$_]*" + Zn0("\\s*:"),
                    relevance: 0
                }]
            }, {
                begin: "(" + A.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
                keywords: "return throw case",
                contains: [E, A.REGEXP_MODE, {
                    className: "function",
                    begin: "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + A.UNDERSCORE_IDENT_RE + ")\\s*=>",
                    returnBegin: !0,
                    end: "\\s*=>",
                    contains: [{
                        className: "params",
                        variants: [{
                            begin: A.UNDERSCORE_IDENT_RE,
                            relevance: 0
                        }, {
                            className: null,
                            begin: /\(\s*\)/,
                            skip: !0
                        }, {
                            begin: /\(/,
                            end: /\)/,
                            excludeBegin: !0,
                            excludeEnd: !0,
                            keywords: Y,
                            contains: L
                        }]
                    }]
                }, {
                    begin: /,/,
                    relevance: 0
                }, {
                    className: "",
                    begin: /\s/,
                    end: /\s*/,
                    skip: !0
                }, {
                    variants: [{
                        begin: G.begin,
                        end: G.end
                    }, {
                        begin: Z.begin,
                        "on:begin": Z.isTrulyOpeningTag,
                        end: Z.end
                    }],
                    subLanguage: "xml",
                    contains: [{
                        begin: Z.begin,
                        end: Z.end,
                        skip: !0,
                        contains: ["self"]
                    }]
                }],
                relevance: 0
            }, {
                className: "function",
                beginKeywords: "function",
                end: /[{;]/,
                excludeEnd: !0,
                keywords: Y,
                contains: ["self", A.inherit(A.TITLE_MODE, {
                    begin: "[A-Za-z$_][0-9A-Za-z$_]*"
                }), N],
                illegal: /%/
            }, {
                beginKeywords: "while if switch catch for"
            }, {
                className: "function",
                begin: A.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
                returnBegin: !0,
                contains: [N, A.inherit(A.TITLE_MODE, {
                    begin: "[A-Za-z$_][0-9A-Za-z$_]*"
                })]
            }, {
                variants: [{
                    begin: "\\.[A-Za-z$_][0-9A-Za-z$_]*"
                }, {
                    begin: "\\$[A-Za-z$_][0-9A-Za-z$_]*"
                }],
                relevance: 0
            }, {
                className: "class",
                beginKeywords: "class",
                end: /[{;=]/,
                excludeEnd: !0,
                illegal: /[:"[\]]/,
                contains: [{
                    beginKeywords: "extends"
                }, A.UNDERSCORE_TITLE_MODE]
            }, {
                begin: /\b(?=constructor)/,
                end: /[{;]/,
                excludeEnd: !0,
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: "[A-Za-z$_][0-9A-Za-z$_]*"
                }), "self", N]
            }, {
                begin: "(get|set)\\s+(?=[A-Za-z$_][0-9A-Za-z$_]*\\()",
                end: /\{/,
                keywords: "get set",
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: "[A-Za-z$_][0-9A-Za-z$_]*"
                }), {
                    begin: /\(\)/
                }, N]
            }, {
                begin: /\$[(.]/
            }]
        }
    }
    Yn0.exports = Ia9
});
