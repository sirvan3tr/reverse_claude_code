var Uo0 = U((HS7, $o0) => {
    function So9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function xo9(...A) {
        return A.map((B) => So9(B)).join("")
    }

    function yo9(A) {
        let Q = {
                keyword: "in of on if for while finally var new function do return void else break catch instanceof with throw case default try this switch continue typeof delete let yield const export super debugger as async await import",
                literal: "true false null undefined NaN Infinity",
                built_in: "eval isFinite isNaN parseFloat parseInt decodeURI decodeURIComponent encodeURI encodeURIComponent escape unescape Object Function Boolean Error EvalError InternalError RangeError ReferenceError StopIteration SyntaxError TypeError URIError Number Math Date String RegExp Array Float32Array Float64Array Int16Array Int32Array Int8Array Uint16Array Uint32Array Uint8Array Uint8ClampedArray ArrayBuffer DataView JSON Intl arguments require module console window document Symbol Set Map WeakSet WeakMap Proxy Reflect Behavior bool color coordinate date double enumeration font geocircle georectangle geoshape int list matrix4x4 parent point quaternion real rect size string url variant vector2d vector3d vector4d Promise"
            },
            B = "[a-zA-Z_][a-zA-Z0-9\\._]*",
            G = {
                className: "keyword",
                begin: "\\bproperty\\b",
                starts: {
                    className: "string",
                    end: "(:|=|;|,|//|/\\*|$)",
                    returnEnd: !0
                }
            },
            Z = {
                className: "keyword",
                begin: "\\bsignal\\b",
                starts: {
                    className: "string",
                    end: "(\\(|:|=|;|,|//|/\\*|$)",
                    returnEnd: !0
                }
            },
            Y = {
                className: "attribute",
                begin: "\\bid\\s*:",
                starts: {
                    className: "string",
                    end: "[a-zA-Z_][a-zA-Z0-9\\._]*",
                    returnEnd: !1
                }
            },
            J = {
                begin: "[a-zA-Z_][a-zA-Z0-9\\._]*\\s*:",
                returnBegin: !0,
                contains: [{
                    className: "attribute",
                    begin: "[a-zA-Z_][a-zA-Z0-9\\._]*",
                    end: "\\s*:",
                    excludeEnd: !0,
                    relevance: 0
                }],
                relevance: 0
            },
            X = {
                begin: xo9("[a-zA-Z_][a-zA-Z0-9\\._]*", /\s*\{/),
                end: /\{/,
                returnBegin: !0,
                relevance: 0,
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: "[a-zA-Z_][a-zA-Z0-9\\._]*"
                })]
            };
        return {
            name: "QML",
            aliases: ["qt"],
            case_insensitive: !1,
            keywords: Q,
            contains: [{
                className: "meta",
                begin: /^\s*['"]use (strict|asm)['"]/
            }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, {
                className: "string",
                begin: "`",
                end: "`",
                contains: [A.BACKSLASH_ESCAPE, {
                    className: "subst",
                    begin: "\\$\\{",
                    end: "\\}"
                }]
            }, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, {
                className: "number",
                variants: [{
                    begin: "\\b(0[bB][01]+)"
                }, {
                    begin: "\\b(0[oO][0-7]+)"
                }, {
                    begin: A.C_NUMBER_RE
                }],
                relevance: 0
            }, {
                begin: "(" + A.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
                keywords: "return throw case",
                contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, A.REGEXP_MODE, {
                    begin: /</,
                    end: />\s*[);\]]/,
                    relevance: 0,
                    subLanguage: "xml"
                }],
                relevance: 0
            }, Z, G, {
                className: "function",
                beginKeywords: "function",
                end: /\{/,
                excludeEnd: !0,
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: /[A-Za-z$_][0-9A-Za-z$_]*/
                }), {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
                }],
                illegal: /\[|%/
            }, {
                begin: "\\." + A.IDENT_RE,
                relevance: 0
            }, Y, J, X],
            illegal: /#/
        }
    }
    $o0.exports = yo9
});
