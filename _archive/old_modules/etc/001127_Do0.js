var Do0 = U((WS7, Ho0) => {
    function Mo9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Ro9(A) {
        return _o9("(?=", A, ")")
    }

    function _o9(...A) {
        return A.map((B) => Mo9(B)).join("")
    }

    function jo9(A) {
        let Y = {
                $pattern: /[A-Za-z]\w+|__\w+__/,
                keyword: ["and", "as", "assert", "async", "await", "break", "class", "continue", "def", "del", "elif", "else", "except", "finally", "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal|10", "not", "or", "pass", "raise", "return", "try", "while", "with", "yield"],
                built_in: ["__import__", "abs", "all", "any", "ascii", "bin", "bool", "breakpoint", "bytearray", "bytes", "callable", "chr", "classmethod", "compile", "complex", "delattr", "dict", "dir", "divmod", "enumerate", "eval", "exec", "filter", "float", "format", "frozenset", "getattr", "globals", "hasattr", "hash", "help", "hex", "id", "input", "int", "isinstance", "issubclass", "iter", "len", "list", "locals", "map", "max", "memoryview", "min", "next", "object", "oct", "open", "ord", "pow", "print", "property", "range", "repr", "reversed", "round", "set", "setattr", "slice", "sorted", "staticmethod", "str", "sum", "super", "tuple", "type", "vars", "zip"],
                literal: ["__debug__", "Ellipsis", "False", "None", "NotImplemented", "True"],
                type: ["Any", "Callable", "Coroutine", "Dict", "List", "Literal", "Generic", "Optional", "Sequence", "Set", "Tuple", "Type", "Union"]
            },
            J = {
                className: "meta",
                begin: /^(>>>|\.\.\.) /
            },
            X = {
                className: "subst",
                begin: /\{/,
                end: /\}/,
                keywords: Y,
                illegal: /#/
            },
            I = {
                begin: /\{\{/,
                relevance: 0
            },
            W = {
                className: "string",
                contains: [A.BACKSLASH_ESCAPE],
                variants: [{
                    begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,
                    end: /'''/,
                    contains: [A.BACKSLASH_ESCAPE, J],
                    relevance: 10
                }, {
                    begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,
                    end: /"""/,
                    contains: [A.BACKSLASH_ESCAPE, J],
                    relevance: 10
                }, {
                    begin: /([fF][rR]|[rR][fF]|[fF])'''/,
                    end: /'''/,
                    contains: [A.BACKSLASH_ESCAPE, J, I, X]
                }, {
                    begin: /([fF][rR]|[rR][fF]|[fF])"""/,
                    end: /"""/,
                    contains: [A.BACKSLASH_ESCAPE, J, I, X]
                }, {
                    begin: /([uU]|[rR])'/,
                    end: /'/,
                    relevance: 10
                }, {
                    begin: /([uU]|[rR])"/,
                    end: /"/,
                    relevance: 10
                }, {
                    begin: /([bB]|[bB][rR]|[rR][bB])'/,
                    end: /'/
                }, {
                    begin: /([bB]|[bB][rR]|[rR][bB])"/,
                    end: /"/
                }, {
                    begin: /([fF][rR]|[rR][fF]|[fF])'/,
                    end: /'/,
                    contains: [A.BACKSLASH_ESCAPE, I, X]
                }, {
                    begin: /([fF][rR]|[rR][fF]|[fF])"/,
                    end: /"/,
                    contains: [A.BACKSLASH_ESCAPE, I, X]
                }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE]
            },
            K = "[0-9](_?[0-9])*",
            V = "(\\b([0-9](_?[0-9])*))?\\.([0-9](_?[0-9])*)|\\b([0-9](_?[0-9])*)\\.",
            H = {
                className: "number",
                relevance: 0,
                variants: [{
                    begin: "(\\b([0-9](_?[0-9])*)|((\\b([0-9](_?[0-9])*))?\\.([0-9](_?[0-9])*)|\\b([0-9](_?[0-9])*)\\.))[eE][+-]?([0-9](_?[0-9])*)[jJ]?\\b"
                }, {
                    begin: "((\\b([0-9](_?[0-9])*))?\\.([0-9](_?[0-9])*)|\\b([0-9](_?[0-9])*)\\.)[jJ]?"
                }, {
                    begin: "\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?\\b"
                }, {
                    begin: "\\b0[bB](_?[01])+[lL]?\\b"
                }, {
                    begin: "\\b0[oO](_?[0-7])+[lL]?\\b"
                }, {
                    begin: "\\b0[xX](_?[0-9a-fA-F])+[lL]?\\b"
                }, {
                    begin: "\\b([0-9](_?[0-9])*)[jJ]\\b"
                }]
            },
            D = {
                className: "comment",
                begin: Ro9(/# type:/),
                end: /$/,
                keywords: Y,
                contains: [{
                    begin: /# type:/
                }, {
                    begin: /#/,
                    end: /\b\B/,
                    endsWithParent: !0
                }]
            },
            F = {
                className: "params",
                variants: [{
                    className: "",
                    begin: /\(\s*\)/,
                    skip: !0
                }, {
                    begin: /\(/,
                    end: /\)/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    keywords: Y,
                    contains: ["self", J, H, W, A.HASH_COMMENT_MODE]
                }]
            };
        return X.contains = [W, H, J], {
            name: "Python",
            aliases: ["py", "gyp", "ipython"],
            keywords: Y,
            illegal: /(<\/|->|\?)|=>/,
            contains: [J, H, {
                begin: /\bself\b/
            }, {
                beginKeywords: "if",
                relevance: 0
            }, W, D, A.HASH_COMMENT_MODE, {
                variants: [{
                    className: "function",
                    beginKeywords: "def"
                }, {
                    className: "class",
                    beginKeywords: "class"
                }],
                end: /:/,
                illegal: /[${=;\n,]/,
                contains: [A.UNDERSCORE_TITLE_MODE, F, {
                    begin: /->/,
                    endsWithParent: !0,
                    keywords: Y
                }]
            }, {
                className: "meta",
                begin: /^[\t ]*@/,
                end: /(?=#)|$/,
                contains: [H, F, W]
            }]
        }
    }
    Ho0.exports = jo9
});
