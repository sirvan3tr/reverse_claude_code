var Xc0 = U((uj7, Jc0) => {
    function Yc0(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Zc0(A) {
        return Be("(?=", A, ")")
    }

    function Sl9(A) {
        return Be("(", A, ")?")
    }

    function Be(...A) {
        return A.map((B) => Yc0(B)).join("")
    }

    function xl9(...A) {
        return "(" + A.map((B) => Yc0(B)).join("|") + ")"
    }

    function yl9(A) {
        let Q = Be(/[A-Z_]/, Sl9(/[A-Z0-9_.-]*:/), /[A-Z0-9_.-]*/),
            B = /[A-Za-z0-9._:-]+/,
            G = {
                className: "symbol",
                begin: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/
            },
            Z = {
                begin: /\s/,
                contains: [{
                    className: "meta-keyword",
                    begin: /#?[a-z_][a-z1-9_-]+/,
                    illegal: /\n/
                }]
            },
            Y = A.inherit(Z, {
                begin: /\(/,
                end: /\)/
            }),
            J = A.inherit(A.APOS_STRING_MODE, {
                className: "meta-string"
            }),
            X = A.inherit(A.QUOTE_STRING_MODE, {
                className: "meta-string"
            }),
            I = {
                endsWithParent: !0,
                illegal: /</,
                relevance: 0,
                contains: [{
                    className: "attr",
                    begin: B,
                    relevance: 0
                }, {
                    begin: /=\s*/,
                    relevance: 0,
                    contains: [{
                        className: "string",
                        endsParent: !0,
                        variants: [{
                            begin: /"/,
                            end: /"/,
                            contains: [G]
                        }, {
                            begin: /'/,
                            end: /'/,
                            contains: [G]
                        }, {
                            begin: /[^\s"'=<>`]+/
                        }]
                    }]
                }]
            };
        return {
            name: "HTML, XML",
            aliases: ["html", "xhtml", "rss", "atom", "xjb", "xsd", "xsl", "plist", "wsf", "svg"],
            case_insensitive: !0,
            contains: [{
                className: "meta",
                begin: /<![a-z]/,
                end: />/,
                relevance: 10,
                contains: [Z, X, J, Y, {
                    begin: /\[/,
                    end: /\]/,
                    contains: [{
                        className: "meta",
                        begin: /<![a-z]/,
                        end: />/,
                        contains: [Z, Y, X, J]
                    }]
                }]
            }, A.COMMENT(/<!--/, /-->/, {
                relevance: 10
            }), {
                begin: /<!\[CDATA\[/,
                end: /\]\]>/,
                relevance: 10
            }, G, {
                className: "meta",
                begin: /<\?xml/,
                end: /\?>/,
                relevance: 10
            }, {
                className: "tag",
                begin: /<style(?=\s|>)/,
                end: />/,
                keywords: {
                    name: "style"
                },
                contains: [I],
                starts: {
                    end: /<\/style>/,
                    returnEnd: !0,
                    subLanguage: ["css", "xml"]
                }
            }, {
                className: "tag",
                begin: /<script(?=\s|>)/,
                end: />/,
                keywords: {
                    name: "script"
                },
                contains: [I],
                starts: {
                    end: /<\/script>/,
                    returnEnd: !0,
                    subLanguage: ["javascript", "handlebars", "xml"]
                }
            }, {
                className: "tag",
                begin: /<>|<\/>/
            }, {
                className: "tag",
                begin: Be(/</, Zc0(Be(Q, xl9(/\/>/, />/, /\s/)))),
                end: /\/?>/,
                contains: [{
                    className: "name",
                    begin: Q,
                    relevance: 0,
                    starts: I
                }]
            }, {
                className: "tag",
                begin: Be(/<\//, Zc0(Be(Q, />/))),
                contains: [{
                    className: "name",
                    begin: Q,
                    relevance: 0
                }, {
                    begin: />/,
                    relevance: 0,
                    endsParent: !0
                }]
            }]
        }
    }
    Jc0.exports = yl9
});
