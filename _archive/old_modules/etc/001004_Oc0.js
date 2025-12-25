var Oc0 = U((aj7, Lc0) => {
    function pl9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function cl9(...A) {
        return A.map((B) => pl9(B)).join("")
    }

    function ll9(A) {
        let Q = {},
            B = {
                begin: /\$\{/,
                end: /\}/,
                contains: ["self", {
                    begin: /:-/,
                    contains: [Q]
                }]
            };
        Object.assign(Q, {
            className: "variable",
            variants: [{
                begin: cl9(/\$[\w\d#@][\w\d_]*/, "(?![\\w\\d])(?![$])")
            }, B]
        });
        let G = {
                className: "subst",
                begin: /\$\(/,
                end: /\)/,
                contains: [A.BACKSLASH_ESCAPE]
            },
            Z = {
                begin: /<<-?\s*(?=\w+)/,
                starts: {
                    contains: [A.END_SAME_AS_BEGIN({
                        begin: /(\w+)/,
                        end: /(\w+)/,
                        className: "string"
                    })]
                }
            },
            Y = {
                className: "string",
                begin: /"/,
                end: /"/,
                contains: [A.BACKSLASH_ESCAPE, Q, G]
            };
        G.contains.push(Y);
        let J = {
                className: "",
                begin: /\\"/
            },
            X = {
                className: "string",
                begin: /'/,
                end: /'/
            },
            I = {
                begin: /\$\(\(/,
                end: /\)\)/,
                contains: [{
                    begin: /\d+#[0-9a-f]+/,
                    className: "number"
                }, A.NUMBER_MODE, Q]
            },
            W = ["fish", "bash", "zsh", "sh", "csh", "ksh", "tcsh", "dash", "scsh"],
            K = A.SHEBANG({
                binary: `(${W.join("|")})`,
                relevance: 10
            }),
            V = {
                className: "function",
                begin: /\w[\w\d_]*\s*\(\s*\)\s*\{/,
                returnBegin: !0,
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: /\w[\w\d_]*/
                })],
                relevance: 0
            };
        return {
            name: "Bash",
            aliases: ["sh", "zsh"],
            keywords: {
                $pattern: /\b[a-z._-]+\b/,
                keyword: "if then else elif fi for while in do done case esac function",
                literal: "true false",
                built_in: "break cd continue eval exec exit export getopts hash pwd readonly return shift test times trap umask unset alias bind builtin caller command declare echo enable help let local logout mapfile printf read readarray source type typeset ulimit unalias set shopt autoload bg bindkey bye cap chdir clone comparguments compcall compctl compdescribe compfiles compgroups compquote comptags comptry compvalues dirs disable disown echotc echoti emulate fc fg float functions getcap getln history integer jobs kill limit log noglob popd print pushd pushln rehash sched setcap setopt stat suspend ttyctl unfunction unhash unlimit unsetopt vared wait whence where which zcompile zformat zftp zle zmodload zparseopts zprof zpty zregexparse zsocket zstyle ztcp"
            },
            contains: [K, A.SHEBANG(), V, I, A.HASH_COMMENT_MODE, Z, Y, J, X, Q]
        }
    }
    Lc0.exports = ll9
});
