var dn0 = U((RP7, mn0) => {
    function ma9(A) {
        let Q = {
                className: "variable",
                variants: [{
                    begin: "\\$\\(" + A.UNDERSCORE_IDENT_RE + "\\)",
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: /\$[@%<?\^\+\*]/
                }]
            },
            B = {
                className: "string",
                begin: /"/,
                end: /"/,
                contains: [A.BACKSLASH_ESCAPE, Q]
            },
            G = {
                className: "variable",
                begin: /\$\([\w-]+\s/,
                end: /\)/,
                keywords: {
                    built_in: "subst patsubst strip findstring filter filter-out sort word wordlist firstword lastword dir notdir suffix basename addsuffix addprefix join wildcard realpath abspath error warning shell origin flavor foreach if or and call eval file value"
                },
                contains: [Q]
            },
            Z = {
                begin: "^" + A.UNDERSCORE_IDENT_RE + "\\s*(?=[:+?]?=)"
            },
            Y = {
                className: "meta",
                begin: /^\.PHONY:/,
                end: /$/,
                keywords: {
                    $pattern: /[\.\w]+/,
                    "meta-keyword": ".PHONY"
                }
            },
            J = {
                className: "section",
                begin: /^[^\s]+:/,
                end: /$/,
                contains: [Q]
            };
        return {
            name: "Makefile",
            aliases: ["mk", "mak", "make"],
            keywords: {
                $pattern: /[\w-]+/,
                keyword: "define endef undefine ifdef ifndef ifeq ifneq else endif include -include sinclude override export unexport private vpath"
            },
            contains: [A.HASH_COMMENT_MODE, Q, B, G, Z, Y, J]
        }
    }
    mn0.exports = ma9
});
