var wn0 = U((zP7, Un0) => {
    function za9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Ca9(...A) {
        return "(" + A.map((B) => za9(B)).join("|") + ")"
    }

    function $a9(A) {
        let Q = Ca9(...["(?:NeedsTeXFormat|RequirePackage|GetIdInfo)", "Provides(?:Expl)?(?:Package|Class|File)", "(?:DeclareOption|ProcessOptions)", "(?:documentclass|usepackage|input|include)", "makeat(?:letter|other)", "ExplSyntax(?:On|Off)", "(?:new|renew|provide)?command", "(?:re)newenvironment", "(?:New|Renew|Provide|Declare)(?:Expandable)?DocumentCommand", "(?:New|Renew|Provide|Declare)DocumentEnvironment", "(?:(?:e|g|x)?def|let)", "(?:begin|end)", "(?:part|chapter|(?:sub){0,2}section|(?:sub)?paragraph)", "caption", "(?:label|(?:eq|page|name)?ref|(?:paren|foot|super)?cite)", "(?:alpha|beta|[Gg]amma|[Dd]elta|(?:var)?epsilon|zeta|eta|[Tt]heta|vartheta)", "(?:iota|(?:var)?kappa|[Ll]ambda|mu|nu|[Xx]i|[Pp]i|varpi|(?:var)rho)", "(?:[Ss]igma|varsigma|tau|[Uu]psilon|[Pp]hi|varphi|chi|[Pp]si|[Oo]mega)", "(?:frac|sum|prod|lim|infty|times|sqrt|leq|geq|left|right|middle|[bB]igg?)", "(?:[lr]angle|q?quad|[lcvdi]?dots|d?dot|hat|tilde|bar)"].map((S) => S + "(?![a-zA-Z@:_])")),
            B = new RegExp(["(?:__)?[a-zA-Z]{2,}_[a-zA-Z](?:_?[a-zA-Z])+:[a-zA-Z]*", "[lgc]__?[a-zA-Z](?:_?[a-zA-Z])*_[a-zA-Z]{2,}", "[qs]__?[a-zA-Z](?:_?[a-zA-Z])+", "use(?:_i)?:[a-zA-Z]*", "(?:else|fi|or):", "(?:if|cs|exp):w", "(?:hbox|vbox):n", "::[a-zA-Z]_unbraced", "::[a-zA-Z:]"].map((S) => S + "(?![a-zA-Z:_])").join("|")),
            G = [{
                begin: /[a-zA-Z@]+/
            }, {
                begin: /[^a-zA-Z@]?/
            }],
            Z = [{
                begin: /\^{6}[0-9a-f]{6}/
            }, {
                begin: /\^{5}[0-9a-f]{5}/
            }, {
                begin: /\^{4}[0-9a-f]{4}/
            }, {
                begin: /\^{3}[0-9a-f]{3}/
            }, {
                begin: /\^{2}[0-9a-f]{2}/
            }, {
                begin: /\^{2}[\u0000-\u007f]/
            }],
            Y = {
                className: "keyword",
                begin: /\\/,
                relevance: 0,
                contains: [{
                    endsParent: !0,
                    begin: Q
                }, {
                    endsParent: !0,
                    begin: B
                }, {
                    endsParent: !0,
                    variants: Z
                }, {
                    endsParent: !0,
                    relevance: 0,
                    variants: G
                }]
            },
            J = {
                className: "params",
                relevance: 0,
                begin: /#+\d?/
            },
            X = {
                variants: Z
            },
            I = {
                className: "built_in",
                relevance: 0,
                begin: /[$&^_]/
            },
            W = {
                className: "meta",
                begin: "% !TeX",
                end: "$",
                relevance: 10
            },
            K = A.COMMENT("%", "$", {
                relevance: 0
            }),
            V = [Y, J, X, I, W, K],
            H = {
                begin: /\{/,
                end: /\}/,
                relevance: 0,
                contains: ["self", ...V]
            },
            D = A.inherit(H, {
                relevance: 0,
                endsParent: !0,
                contains: [H, ...V]
            }),
            F = {
                begin: /\[/,
                end: /\]/,
                endsParent: !0,
                relevance: 0,
                contains: [H, ...V]
            },
            E = {
                begin: /\s+/,
                relevance: 0
            },
            z = [D],
            $ = [F],
            L = function(S, u) {
                return {
                    contains: [E],
                    starts: {
                        relevance: 0,
                        contains: S,
                        starts: u
                    }
                }
            },
            N = function(S, u) {
                return {
                    begin: "\\\\" + S + "(?![a-zA-Z@:_])",
                    keywords: {
                        $pattern: /\\[a-zA-Z]+/,
                        keyword: "\\" + S
                    },
                    relevance: 0,
                    contains: [E],
                    starts: u
                }
            },
            M = function(S, u) {
                return A.inherit({
                    begin: "\\\\begin(?=[ \t]*(\\r?\\n[ \t]*)?\\{" + S + "\\})",
                    keywords: {
                        $pattern: /\\[a-zA-Z]+/,
                        keyword: "\\begin"
                    },
                    relevance: 0
                }, L(z, u))
            },
            R = (S = "string") => {
                return A.END_SAME_AS_BEGIN({
                    className: S,
                    begin: /(.|\r?\n)/,
                    end: /(.|\r?\n)/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    endsParent: !0
                })
            },
            j = function(S) {
                return {
                    className: "string",
                    end: "(?=\\\\end\\{" + S + "\\})"
                }
            },
            P = (S = "string") => {
                return {
                    relevance: 0,
                    begin: /\{/,
                    starts: {
                        endsParent: !0,
                        contains: [{
                            className: S,
                            end: /(?=\})/,
                            endsParent: !0,
                            contains: [{
                                begin: /\{/,
                                end: /\}/,
                                relevance: 0,
                                contains: ["self"]
                            }]
                        }]
                    }
                }
            },
            b = [...["verb", "lstinline"].map((S) => N(S, {
                contains: [R()]
            })), N("mint", L(z, {
                contains: [R()]
            })), N("mintinline", L(z, {
                contains: [P(), R()]
            })), N("url", {
                contains: [P("link"), P("link")]
            }), N("hyperref", {
                contains: [P("link")]
            }), N("href", L($, {
                contains: [P("link")]
            })), ...[].concat(...["", "\\*"].map((S) => [M("verbatim" + S, j("verbatim" + S)), M("filecontents" + S, L(z, j("filecontents" + S))), ...["", "B", "L"].map((u) => M(u + "Verbatim" + S, L($, j(u + "Verbatim" + S))))])), M("minted", L($, L(z, j("minted"))))];
        return {
            name: "LaTeX",
            aliases: ["tex"],
            contains: [...b, ...V]
        }
    }
    Un0.exports = $a9
});
