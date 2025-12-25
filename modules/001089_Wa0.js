var Wa0 = U((vP7, Ia0) => {
    function Xa0(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function S3A(...A) {
        return A.map((B) => Xa0(B)).join("")
    }

    function Ja0(...A) {
        return "(" + A.map((B) => Xa0(B)).join("|") + ")"
    }

    function ra9(A) {
        let Q = ["abs", "accept", "alarm", "and", "atan2", "bind", "binmode", "bless", "break", "caller", "chdir", "chmod", "chomp", "chop", "chown", "chr", "chroot", "close", "closedir", "connect", "continue", "cos", "crypt", "dbmclose", "dbmopen", "defined", "delete", "die", "do", "dump", "each", "else", "elsif", "endgrent", "endhostent", "endnetent", "endprotoent", "endpwent", "endservent", "eof", "eval", "exec", "exists", "exit", "exp", "fcntl", "fileno", "flock", "for", "foreach", "fork", "format", "formline", "getc", "getgrent", "getgrgid", "getgrnam", "gethostbyaddr", "gethostbyname", "gethostent", "getlogin", "getnetbyaddr", "getnetbyname", "getnetent", "getpeername", "getpgrp", "getpriority", "getprotobyname", "getprotobynumber", "getprotoent", "getpwent", "getpwnam", "getpwuid", "getservbyname", "getservbyport", "getservent", "getsockname", "getsockopt", "given", "glob", "gmtime", "goto", "grep", "gt", "hex", "if", "index", "int", "ioctl", "join", "keys", "kill", "last", "lc", "lcfirst", "length", "link", "listen", "local", "localtime", "log", "lstat", "lt", "ma", "map", "mkdir", "msgctl", "msgget", "msgrcv", "msgsnd", "my", "ne", "next", "no", "not", "oct", "open", "opendir", "or", "ord", "our", "pack", "package", "pipe", "pop", "pos", "print", "printf", "prototype", "push", "q|0", "qq", "quotemeta", "qw", "qx", "rand", "read", "readdir", "readline", "readlink", "readpipe", "recv", "redo", "ref", "rename", "require", "reset", "return", "reverse", "rewinddir", "rindex", "rmdir", "say", "scalar", "seek", "seekdir", "select", "semctl", "semget", "semop", "send", "setgrent", "sethostent", "setnetent", "setpgrp", "setpriority", "setprotoent", "setpwent", "setservent", "setsockopt", "shift", "shmctl", "shmget", "shmread", "shmwrite", "shutdown", "sin", "sleep", "socket", "socketpair", "sort", "splice", "split", "sprintf", "sqrt", "srand", "stat", "state", "study", "sub", "substr", "symlink", "syscall", "sysopen", "sysread", "sysseek", "system", "syswrite", "tell", "telldir", "tie", "tied", "time", "times", "tr", "truncate", "uc", "ucfirst", "umask", "undef", "unless", "unlink", "unpack", "unshift", "untie", "until", "use", "utime", "values", "vec", "wait", "waitpid", "wantarray", "warn", "when", "while", "write", "x|0", "xor", "y|0"],
            B = /[dualxmsipngr]{0,12}/,
            G = {
                $pattern: /[\w.]+/,
                keyword: Q.join(" ")
            },
            Z = {
                className: "subst",
                begin: "[$@]\\{",
                end: "\\}",
                keywords: G
            },
            Y = {
                begin: /->\{/,
                end: /\}/
            },
            J = {
                variants: [{
                    begin: /\$\d/
                }, {
                    begin: S3A(/[$%@](\^\w\b|#\w+(::\w+)*|\{\w+\}|\w+(::\w*)*)/, "(?![A-Za-z])(?![@$%])")
                }, {
                    begin: /[$%@][^\s\w{]/,
                    relevance: 0
                }]
            },
            X = [A.BACKSLASH_ESCAPE, Z, J],
            I = [/!/, /\//, /\|/, /\?/, /'/, /"/, /#/],
            W = (H, D, F = "\\1") => {
                let E = F === "\\1" ? F : S3A(F, D);
                return S3A(S3A("(?:", H, ")"), D, /(?:\\.|[^\\\/])*?/, E, /(?:\\.|[^\\\/])*?/, F, B)
            },
            K = (H, D, F) => {
                return S3A(S3A("(?:", H, ")"), D, /(?:\\.|[^\\\/])*?/, F, B)
            },
            V = [J, A.HASH_COMMENT_MODE, A.COMMENT(/^=\w/, /=cut/, {
                endsWithParent: !0
            }), Y, {
                className: "string",
                contains: X,
                variants: [{
                    begin: "q[qwxr]?\\s*\\(",
                    end: "\\)",
                    relevance: 5
                }, {
                    begin: "q[qwxr]?\\s*\\[",
                    end: "\\]",
                    relevance: 5
                }, {
                    begin: "q[qwxr]?\\s*\\{",
                    end: "\\}",
                    relevance: 5
                }, {
                    begin: "q[qwxr]?\\s*\\|",
                    end: "\\|",
                    relevance: 5
                }, {
                    begin: "q[qwxr]?\\s*<",
                    end: ">",
                    relevance: 5
                }, {
                    begin: "qw\\s+q",
                    end: "q",
                    relevance: 5
                }, {
                    begin: "'",
                    end: "'",
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: '"',
                    end: '"'
                }, {
                    begin: "`",
                    end: "`",
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: /\{\w+\}/,
                    relevance: 0
                }, {
                    begin: "-?\\w+\\s*=>",
                    relevance: 0
                }]
            }, {
                className: "number",
                begin: "(\\b0[0-7_]+)|(\\b0x[0-9a-fA-F_]+)|(\\b[1-9][0-9_]*(\\.[0-9_]+)?)|[0_]\\b",
                relevance: 0
            }, {
                begin: "(\\/\\/|" + A.RE_STARTERS_RE + "|\\b(split|return|print|reverse|grep)\\b)\\s*",
                keywords: "split return print reverse grep",
                relevance: 0,
                contains: [A.HASH_COMMENT_MODE, {
                    className: "regexp",
                    variants: [{
                        begin: W("s|tr|y", Ja0(...I))
                    }, {
                        begin: W("s|tr|y", "\\(", "\\)")
                    }, {
                        begin: W("s|tr|y", "\\[", "\\]")
                    }, {
                        begin: W("s|tr|y", "\\{", "\\}")
                    }],
                    relevance: 2
                }, {
                    className: "regexp",
                    variants: [{
                        begin: /(m|qr)\/\//,
                        relevance: 0
                    }, {
                        begin: K("(?:m|qr)?", /\//, /\//)
                    }, {
                        begin: K("m|qr", Ja0(...I), /\1/)
                    }, {
                        begin: K("m|qr", /\(/, /\)/)
                    }, {
                        begin: K("m|qr", /\[/, /\]/)
                    }, {
                        begin: K("m|qr", /\{/, /\}/)
                    }]
                }]
            }, {
                className: "function",
                beginKeywords: "sub",
                end: "(\\s*\\(.*?\\))?[;{]",
                excludeEnd: !0,
                relevance: 5,
                contains: [A.TITLE_MODE]
            }, {
                begin: "-\\w\\b",
                relevance: 0
            }, {
                begin: "^__DATA__$",
                end: "^__END__$",
                subLanguage: "mojolicious",
                contains: [{
                    begin: "^@@.*",
                    end: "$",
                    className: "comment"
                }]
            }];
        return Z.contains = V, Y.contains = V, {
            name: "Perl",
            aliases: ["pl", "pm"],
            keywords: G,
            contains: V
        }
    }
    Ia0.exports = ra9
});
