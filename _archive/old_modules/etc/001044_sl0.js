var sl0 = U((vT7, rl0) => {
    function Jn9(A) {
        let B = "([a-z'][a-zA-Z0-9_']*:[a-z'][a-zA-Z0-9_']*|[a-z'][a-zA-Z0-9_']*)",
            G = {
                keyword: "after and andalso|10 band begin bnot bor bsl bzr bxor case catch cond div end fun if let not of orelse|10 query receive rem try when xor",
                literal: "false true"
            },
            Z = A.COMMENT("%", "$"),
            Y = {
                className: "number",
                begin: "\\b(\\d+(_\\d+)*#[a-fA-F0-9]+(_[a-fA-F0-9]+)*|\\d+(_\\d+)*(\\.\\d+(_\\d+)*)?([eE][-+]?\\d+)?)",
                relevance: 0
            },
            J = {
                begin: "fun\\s+[a-z'][a-zA-Z0-9_']*/\\d+"
            },
            X = {
                begin: B + "\\(",
                end: "\\)",
                returnBegin: !0,
                relevance: 0,
                contains: [{
                    begin: B,
                    relevance: 0
                }, {
                    begin: "\\(",
                    end: "\\)",
                    endsWithParent: !0,
                    returnEnd: !0,
                    relevance: 0
                }]
            },
            I = {
                begin: /\{/,
                end: /\}/,
                relevance: 0
            },
            W = {
                begin: "\\b_([A-Z][A-Za-z0-9_]*)?",
                relevance: 0
            },
            K = {
                begin: "[A-Z][a-zA-Z0-9_]*",
                relevance: 0
            },
            V = {
                begin: "#" + A.UNDERSCORE_IDENT_RE,
                relevance: 0,
                returnBegin: !0,
                contains: [{
                    begin: "#" + A.UNDERSCORE_IDENT_RE,
                    relevance: 0
                }, {
                    begin: /\{/,
                    end: /\}/,
                    relevance: 0
                }]
            },
            H = {
                beginKeywords: "fun receive if try case",
                end: "end",
                keywords: G
            };
        H.contains = [Z, J, A.inherit(A.APOS_STRING_MODE, {
            className: ""
        }), H, X, A.QUOTE_STRING_MODE, Y, I, W, K, V];
        let D = [Z, J, H, X, A.QUOTE_STRING_MODE, Y, I, W, K, V];
        X.contains[1].contains = D, I.contains = D, V.contains[1].contains = D;
        let F = ["-module", "-record", "-undef", "-export", "-ifdef", "-ifndef", "-author", "-copyright", "-doc", "-vsn", "-import", "-include", "-include_lib", "-compile", "-define", "-else", "-endif", "-file", "-behaviour", "-behavior", "-spec"],
            E = {
                className: "params",
                begin: "\\(",
                end: "\\)",
                contains: D
            };
        return {
            name: "Erlang",
            aliases: ["erl"],
            keywords: G,
            illegal: "(</|\\*=|\\+=|-=|/\\*|\\*/|\\(\\*|\\*\\))",
            contains: [{
                className: "function",
                begin: "^[a-z'][a-zA-Z0-9_']*\\s*\\(",
                end: "->",
                returnBegin: !0,
                illegal: "\\(|#|//|/\\*|\\\\|:|;",
                contains: [E, A.inherit(A.TITLE_MODE, {
                    begin: "[a-z'][a-zA-Z0-9_']*"
                })],
                starts: {
                    end: ";|\\.",
                    keywords: G,
                    contains: D
                }
            }, Z, {
                begin: "^-",
                end: "\\.",
                relevance: 0,
                excludeEnd: !0,
                returnBegin: !0,
                keywords: {
                    $pattern: "-" + A.IDENT_RE,
                    keyword: F.map((z) => `${z}|1.5`).join(" ")
                },
                contains: [E]
            }, Y, A.QUOTE_STRING_MODE, V, W, K, I, {
                begin: /\.$/
            }]
        }
    }
    rl0.exports = Jn9
});
