var qo0 = U((DS7, wo0) => {
    function vo9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function ko9(A) {
        return JU1("(?=", A, ")")
    }

    function JU1(...A) {
        return A.map((B) => vo9(B)).join("")
    }

    function bo9(A) {
        let Q = /(?:(?:[a-zA-Z]|\.[._a-zA-Z])[._a-zA-Z0-9]*)|\.(?!\d)/,
            B = /[a-zA-Z][a-zA-Z_0-9]*/;
        return {
            name: "R",
            illegal: /->/,
            keywords: {
                $pattern: Q,
                keyword: "function if in break next repeat else for while",
                literal: "NULL NA TRUE FALSE Inf NaN NA_integer_|10 NA_real_|10 NA_character_|10 NA_complex_|10",
                built_in: "LETTERS letters month.abb month.name pi T F abs acos acosh all any anyNA Arg as.call as.character as.complex as.double as.environment as.integer as.logical as.null.default as.numeric as.raw asin asinh atan atanh attr attributes baseenv browser c call ceiling class Conj cos cosh cospi cummax cummin cumprod cumsum digamma dim dimnames emptyenv exp expression floor forceAndCall gamma gc.time globalenv Im interactive invisible is.array is.atomic is.call is.character is.complex is.double is.environment is.expression is.finite is.function is.infinite is.integer is.language is.list is.logical is.matrix is.na is.name is.nan is.null is.numeric is.object is.pairlist is.raw is.recursive is.single is.symbol lazyLoadDBfetch length lgamma list log max min missing Mod names nargs nzchar oldClass on.exit pos.to.env proc.time prod quote range Re rep retracemem return round seq_along seq_len seq.int sign signif sin sinh sinpi sqrt standardGeneric substitute sum switch tan tanh tanpi tracemem trigamma trunc unclass untracemem UseMethod xtfrm"
            },
            compilerExtensions: [(G, Z) => {
                if (!G.beforeMatch) return;
                if (G.starts) throw Error("beforeMatch cannot be used with starts");
                let Y = Object.assign({}, G);
                Object.keys(G).forEach((J) => {
                    delete G[J]
                }), G.begin = JU1(Y.beforeMatch, ko9(Y.begin)), G.starts = {
                    relevance: 0,
                    contains: [Object.assign(Y, {
                        endsParent: !0
                    })]
                }, G.relevance = 0, delete Y.beforeMatch
            }],
            contains: [A.COMMENT(/#'/, /$/, {
                contains: [{
                    className: "doctag",
                    begin: "@examples",
                    starts: {
                        contains: [{
                            begin: /\n/
                        }, {
                            begin: /#'\s*(?=@[a-zA-Z]+)/,
                            endsParent: !0
                        }, {
                            begin: /#'/,
                            end: /$/,
                            excludeBegin: !0
                        }]
                    }
                }, {
                    className: "doctag",
                    begin: "@param",
                    end: /$/,
                    contains: [{
                        className: "variable",
                        variants: [{
                            begin: Q
                        }, {
                            begin: /`(?:\\.|[^`\\])+`/
                        }],
                        endsParent: !0
                    }]
                }, {
                    className: "doctag",
                    begin: /@[a-zA-Z]+/
                }, {
                    className: "meta-keyword",
                    begin: /\\[a-zA-Z]+/
                }]
            }), A.HASH_COMMENT_MODE, {
                className: "string",
                contains: [A.BACKSLASH_ESCAPE],
                variants: [A.END_SAME_AS_BEGIN({
                    begin: /[rR]"(-*)\(/,
                    end: /\)(-*)"/
                }), A.END_SAME_AS_BEGIN({
                    begin: /[rR]"(-*)\{/,
                    end: /\}(-*)"/
                }), A.END_SAME_AS_BEGIN({
                    begin: /[rR]"(-*)\[/,
                    end: /\](-*)"/
                }), A.END_SAME_AS_BEGIN({
                    begin: /[rR]'(-*)\(/,
                    end: /\)(-*)'/
                }), A.END_SAME_AS_BEGIN({
                    begin: /[rR]'(-*)\{/,
                    end: /\}(-*)'/
                }), A.END_SAME_AS_BEGIN({
                    begin: /[rR]'(-*)\[/,
                    end: /\](-*)'/
                }), {
                    begin: '"',
                    end: '"',
                    relevance: 0
                }, {
                    begin: "'",
                    end: "'",
                    relevance: 0
                }]
            }, {
                className: "number",
                relevance: 0,
                beforeMatch: /([^a-zA-Z0-9._])/,
                variants: [{
                    match: /0[xX][0-9a-fA-F]+\.[0-9a-fA-F]*[pP][+-]?\d+i?/
                }, {
                    match: /0[xX][0-9a-fA-F]+([pP][+-]?\d+)?[Li]?/
                }, {
                    match: /(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?[Li]?/
                }]
            }, {
                begin: "%",
                end: "%"
            }, {
                begin: JU1(B, "\\s+<-\\s+")
            }, {
                begin: "`",
                end: "`",
                contains: [{
                    begin: /\\./
                }]
            }]
        }
    }
    wo0.exports = bo9
});
