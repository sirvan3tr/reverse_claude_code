var ur0 = U((lS7, gr0) => {
    function vr9(A) {
        var Q = {
                className: "params",
                begin: "\\(",
                end: "\\)"
            },
            B = "attribute block constant cycle date dump include max min parent random range source template_from_string",
            G = {
                beginKeywords: B,
                keywords: {
                    name: B
                },
                relevance: 0,
                contains: [Q]
            },
            Z = {
                begin: /\|[A-Za-z_]+:?/,
                keywords: "abs batch capitalize column convert_encoding date date_modify default escape filter first format inky_to_html inline_css join json_encode keys last length lower map markdown merge nl2br number_format raw reduce replace reverse round slice sort spaceless split striptags title trim upper url_encode",
                contains: [G]
            },
            Y = "apply autoescape block deprecated do embed extends filter flush for from if import include macro sandbox set use verbatim with";
        return Y = Y + " " + Y.split(" ").map(function(J) {
            return "end" + J
        }).join(" "), {
            name: "Twig",
            aliases: ["craftcms"],
            case_insensitive: !0,
            subLanguage: "xml",
            contains: [A.COMMENT(/\{#/, /#\}/), {
                className: "template-tag",
                begin: /\{%/,
                end: /%\}/,
                contains: [{
                    className: "name",
                    begin: /\w+/,
                    keywords: Y,
                    starts: {
                        endsWithParent: !0,
                        contains: [Z, G],
                        relevance: 0
                    }
                }]
            }, {
                className: "template-variable",
                begin: /\{\{/,
                end: /\}\}/,
                contains: ["self", Z, G]
            }]
        }
    }
    gr0.exports = vr9
});
