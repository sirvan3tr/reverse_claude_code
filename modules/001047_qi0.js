var qi0 = U((iT7, wi0) => {
    function qn9(A) {
        let Q = {
            keyword: "break default func interface select case map struct chan else goto package switch const fallthrough if range type continue for import return var go defer bool byte complex64 complex128 float32 float64 int8 int16 int32 int64 string uint8 uint16 uint32 uint64 int uint uintptr rune",
            literal: "true false iota nil",
            built_in: "append cap close complex copy imag len make new panic print println real recover delete"
        };
        return {
            name: "Go",
            aliases: ["golang"],
            keywords: Q,
            illegal: "</",
            contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, {
                className: "string",
                variants: [A.QUOTE_STRING_MODE, A.APOS_STRING_MODE, {
                    begin: "`",
                    end: "`"
                }]
            }, {
                className: "number",
                variants: [{
                    begin: A.C_NUMBER_RE + "[i]",
                    relevance: 1
                }, A.C_NUMBER_MODE]
            }, {
                begin: /:=/
            }, {
                className: "function",
                beginKeywords: "func",
                end: "\\s*(\\{|$)",
                excludeEnd: !0,
                contains: [A.TITLE_MODE, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    keywords: Q,
                    illegal: /["']/
                }]
            }]
        }
    }
    wi0.exports = qn9
});
