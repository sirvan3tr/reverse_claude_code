var pi0 = U((BP7, di0) => {
    function mn9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function dn9(...A) {
        return A.map((B) => mn9(B)).join("")
    }

    function pn9(A) {
        let G = {
                className: "attribute",
                begin: dn9("^", /[A-Za-z][A-Za-z0-9-]*/, "(?=\\:\\s)"),
                starts: {
                    contains: [{
                        className: "punctuation",
                        begin: /: /,
                        relevance: 0,
                        starts: {
                            end: "$",
                            relevance: 0
                        }
                    }]
                }
            },
            Z = [G, {
                begin: "\\n\\n",
                starts: {
                    subLanguage: [],
                    endsWithParent: !0
                }
            }];
        return {
            name: "HTTP",
            aliases: ["https"],
            illegal: /\S/,
            contains: [{
                begin: "^(?=HTTP/(2|1\\.[01]) \\d{3})",
                end: /$/,
                contains: [{
                    className: "meta",
                    begin: "HTTP/(2|1\\.[01])"
                }, {
                    className: "number",
                    begin: "\\b\\d{3}\\b"
                }],
                starts: {
                    end: /\b\B/,
                    illegal: /\S/,
                    contains: Z
                }
            }, {
                begin: "(?=^[A-Z]+ (.*?) HTTP/(2|1\\.[01])$)",
                end: /$/,
                contains: [{
                    className: "string",
                    begin: " ",
                    end: " ",
                    excludeBegin: !0,
                    excludeEnd: !0
                }, {
                    className: "meta",
                    begin: "HTTP/(2|1\\.[01])"
                }, {
                    className: "keyword",
                    begin: "[A-Z]+"
                }],
                starts: {
                    end: /\b\B/,
                    illegal: /\S/,
                    contains: Z
                }
            }, A.inherit(G, {
                relevance: 0
            })]
        }
    }
    di0.exports = pn9
});
